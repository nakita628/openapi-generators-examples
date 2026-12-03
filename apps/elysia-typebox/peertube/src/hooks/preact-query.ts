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

export function getStaticWebVideosFilenameQueryKey(
  params: Parameters<(typeof client.static)['web-videos']>[0],
) {
  return ['static', '/static/web-videos/{filename}', params] as const
}

export function getStaticWebVideosFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']>[0],
  options?: Parameters<ReturnType<(typeof client.static)['web-videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStaticWebVideosFilenameQueryKey>
  >({
    queryKey: getStaticWebVideosFilenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.static['web-videos'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStaticWebVideosFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStaticWebVideosFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.static)['web-videos']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStaticWebVideosFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStaticWebVideosFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStaticWebVideosFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.static)['web-videos']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStaticWebVideosFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStaticWebVideosPrivateFilenameQueryKey(
  params: Parameters<(typeof client.static)['web-videos']['private']>[0],
  options?: Parameters<ReturnType<(typeof client.static)['web-videos']['private']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['static', '/static/web-videos/private/{filename}', params, keyArgs] as const
}

export function getStaticWebVideosPrivateFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']['private']>[0],
  options?: Parameters<ReturnType<(typeof client.static)['web-videos']['private']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStaticWebVideosPrivateFilenameQueryKey>
  >({
    queryKey: getStaticWebVideosPrivateFilenameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.static['web-videos']
        .private(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStaticWebVideosPrivateFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']['private']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStaticWebVideosPrivateFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.static)['web-videos']['private']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStaticWebVideosPrivateFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStaticWebVideosPrivateFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['web-videos']['private']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.static)['web-videos']['private']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStaticWebVideosPrivateFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.static)['web-videos']['private']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStaticWebVideosPrivateFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStaticStreamingPlaylistsHlsFilenameQueryKey(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']>[0],
) {
  return ['static', '/static/streaming-playlists/hls/{filename}', params] as const
}

export function getStaticStreamingPlaylistsHlsFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']>[0],
  options?: Parameters<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStaticStreamingPlaylistsHlsFilenameQueryKey>
  >({
    queryKey: getStaticStreamingPlaylistsHlsFilenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.static['streaming-playlists']
        .hls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStaticStreamingPlaylistsHlsFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStaticStreamingPlaylistsHlsFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStaticStreamingPlaylistsHlsFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStaticStreamingPlaylistsHlsFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStaticStreamingPlaylistsHlsFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.static)['streaming-playlists']['hls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStaticStreamingPlaylistsHlsFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStaticStreamingPlaylistsHlsPrivateFilenameQueryKey(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']['private']>[0],
  options?: Parameters<
    ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['static', '/static/streaming-playlists/hls/private/{filename}', params, keyArgs] as const
}

export function getStaticStreamingPlaylistsHlsPrivateFilenameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']['private']>[0],
  options?: Parameters<
    ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStaticStreamingPlaylistsHlsPrivateFilenameQueryKey>
  >({
    queryKey: getStaticStreamingPlaylistsHlsPrivateFilenameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.static['streaming-playlists'].hls
        .private(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStaticStreamingPlaylistsHlsPrivateFilename<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']['private']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStaticStreamingPlaylistsHlsPrivateFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStaticStreamingPlaylistsHlsPrivateFilenameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStaticStreamingPlaylistsHlsPrivateFilename<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.static)['streaming-playlists']['hls']['private']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStaticStreamingPlaylistsHlsPrivateFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.static)['streaming-playlists']['hls']['private']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStaticStreamingPlaylistsHlsPrivateFilenameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDownloadVideosGenerateVideoIdOrUUIDQueryKey(
  params: Parameters<typeof client.download.videos.generate>[0],
  options: Parameters<ReturnType<typeof client.download.videos.generate>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['download', '/download/videos/generate/{videoIdOrUUID}', params, keyArgs] as const
}

export function getDownloadVideosGenerateVideoIdOrUUIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.videos.generate>[0],
  options: Parameters<ReturnType<typeof client.download.videos.generate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDownloadVideosGenerateVideoIdOrUUIDQueryKey>
  >({
    queryKey: getDownloadVideosGenerateVideoIdOrUUIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.download.videos
        .generate(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDownloadVideosGenerateVideoIdOrUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.videos.generate>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDownloadVideosGenerateVideoIdOrUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.download.videos.generate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDownloadVideosGenerateVideoIdOrUUIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDownloadVideosGenerateVideoIdOrUUID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.download.videos.generate>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.download.videos.generate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDownloadVideosGenerateVideoIdOrUUIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.download.videos.generate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDownloadVideosGenerateVideoIdOrUUIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFeedsPodcastVideosXmlQueryKey(
  options?: Parameters<(typeof client.feeds.podcast)['videos.xml']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feeds', '/feeds/podcast/videos.xml', keyArgs] as const
}

export function getFeedsPodcastVideosXmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.feeds.podcast)['videos.xml']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeedsPodcastVideosXmlQueryKey>
  >({
    queryKey: getFeedsPodcastVideosXmlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feeds.podcast['videos.xml'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeedsPodcastVideosXml<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsPodcastVideosXmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.feeds.podcast)['videos.xml']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedsPodcastVideosXmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedsPodcastVideosXml<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.feeds.podcast)['videos.xml']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsPodcastVideosXmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.feeds.podcast)['videos.xml']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedsPodcastVideosXmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeedsPodcastVideoChaptersJsonQueryKey(
  options: Parameters<(typeof client.feeds.podcast)['video-chapters.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feeds', '/feeds/podcast/video-chapters.json', keyArgs] as const
}

export function getFeedsPodcastVideoChaptersJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.feeds.podcast)['video-chapters.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeedsPodcastVideoChaptersJsonQueryKey>
  >({
    queryKey: getFeedsPodcastVideoChaptersJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feeds.podcast['video-chapters.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeedsPodcastVideoChaptersJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsPodcastVideoChaptersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.feeds.podcast)['video-chapters.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFeedsPodcastVideoChaptersJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFeedsPodcastVideoChaptersJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.feeds.podcast)['video-chapters.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsPodcastVideoChaptersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.feeds.podcast)['video-chapters.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFeedsPodcastVideoChaptersJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsNameQueryKey(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return ['api', '/api/v1/accounts/{name}', params] as const
}

export function getApiV1AccountsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsNameQueryKey>
  >({
    queryKey: getApiV1AccountsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AccountsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AccountsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AccountsNameVideosQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/videos', params, keyArgs] as const
}

export function getApiV1AccountsNameVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsNameVideosQueryKey>
  >({
    queryKey: getApiV1AccountsNameVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsNameVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsNameVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsNameVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsNameVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsNameFollowersQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/followers', params, keyArgs] as const
}

export function getApiV1AccountsNameFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsNameFollowersQueryKey>
  >({
    queryKey: getApiV1AccountsNameFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsNameFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsNameFollowersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsNameFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsNameFollowersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsQueryKey(
  options?: Parameters<typeof client.api.v1.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts', keyArgs] as const
}

export function getApiV1AccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsQueryKey>
  >({
    queryKey: getApiV1AccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ConfigQueryKey() {
  return ['api', '/api/v1/config'] as const
}

export function getApiV1ConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigQueryKey>
  >({
    queryKey: getApiV1ConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Config<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Config<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ConfigAboutQueryKey() {
  return ['api', '/api/v1/config/about'] as const
}

export function getApiV1ConfigAboutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.about.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.about.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.about.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.about.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigAboutQueryKey>
  >({
    queryKey: getApiV1ConfigAboutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ConfigAbout<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.about.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.config.about.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConfigAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ConfigAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ConfigAbout<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.about.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.config.about.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConfigAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ConfigAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ConfigCustomQueryKey() {
  return ['api', '/api/v1/config/custom'] as const
}

export function getApiV1ConfigCustomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.custom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.custom.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigCustomQueryKey>
  >({
    queryKey: getApiV1ConfigCustomQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.custom.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ConfigCustom<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.custom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.config.custom.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConfigCustomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.custom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ConfigCustomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ConfigCustom<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.custom.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.config.custom.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConfigCustomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.custom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ConfigCustomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1ConfigCustomMutationKey() {
  return ['api', '/api/v1/config/custom', 'PUT'] as const
}

export function getPutApiV1ConfigCustomMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.custom.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.config.custom.put>[0]
      options?: Parameters<typeof client.api.v1.config.custom.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigCustomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.custom.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ConfigCustom<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.config.custom.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.config.custom.put>[0]
          options?: Parameters<typeof client.api.v1.config.custom.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1ConfigCustomMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ConfigCustomMutationKey() {
  return ['api', '/api/v1/config/custom', 'DELETE'] as const
}

export function getDeleteApiV1ConfigCustomMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.config.custom.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.config.custom.delete>[0]
      options?: Parameters<typeof client.api.v1.config.custom.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ConfigCustomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.custom.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ConfigCustom<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.custom.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.config.custom.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.config.custom.delete>[0]
          options?: Parameters<typeof client.api.v1.config.custom.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ConfigCustomMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ConfigInstanceBannerPickMutationKey() {
  return ['api', '/api/v1/config/instance-banner/pick', 'POST'] as const
}

export function getPostApiV1ConfigInstanceBannerPickMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['pick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['pick']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[0]
      options?: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ConfigInstanceBannerPickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config['instance-banner'].pick.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ConfigInstanceBannerPick<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['pick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['pick']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[0]
          options?: Parameters<(typeof client.api.v1.config)['instance-banner']['pick']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ConfigInstanceBannerPickMutationOptions<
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

export function getDeleteApiV1ConfigInstanceBannerMutationKey() {
  return ['api', '/api/v1/config/instance-banner', 'DELETE'] as const
}

export function getDeleteApiV1ConfigInstanceBannerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[0]
      options?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ConfigInstanceBannerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config['instance-banner'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ConfigInstanceBanner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.config)['instance-banner']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[0]
          options?: Parameters<(typeof client.api.v1.config)['instance-banner']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ConfigInstanceBannerMutationOptions<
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

export function getPostApiV1ConfigInstanceAvatarPickMutationKey() {
  return ['api', '/api/v1/config/instance-avatar/pick', 'POST'] as const
}

export function getPostApiV1ConfigInstanceAvatarPickMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[0]
      options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ConfigInstanceAvatarPickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config['instance-avatar'].pick.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ConfigInstanceAvatarPick<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[0]
          options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['pick']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ConfigInstanceAvatarPickMutationOptions<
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

export function getDeleteApiV1ConfigInstanceAvatarMutationKey() {
  return ['api', '/api/v1/config/instance-avatar', 'DELETE'] as const
}

export function getDeleteApiV1ConfigInstanceAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[0]
      options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ConfigInstanceAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config['instance-avatar'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ConfigInstanceAvatar<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.config)['instance-avatar']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[0]
          options?: Parameters<(typeof client.api.v1.config)['instance-avatar']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ConfigInstanceAvatarMutationOptions<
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

export function getPostApiV1ConfigInstanceLogoLogoTypePickMutationKey() {
  return ['api', '/api/v1/config/instance-logo/{logoType}/pick', 'POST'] as const
}

export function getPostApiV1ConfigInstanceLogoLogoTypePickMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1.config)['instance-logo']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ConfigInstanceLogoLogoTypePickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config['instance-logo'](params).pick.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ConfigInstanceLogoLogoTypePick<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1.config)['instance-logo']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1.config)['instance-logo']>['pick']['post']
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
  const mutationDefaults = getPostApiV1ConfigInstanceLogoLogoTypePickMutationOptions<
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

export function getDeleteApiV1ConfigInstanceLogoLogoTypeMutationKey() {
  return ['api', '/api/v1/config/instance-logo/{logoType}', 'DELETE'] as const
}

export function getDeleteApiV1ConfigInstanceLogoLogoTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1.config)['instance-logo']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ConfigInstanceLogoLogoTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config['instance-logo'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ConfigInstanceLogoLogoType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1.config)['instance-logo']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1.config)['instance-logo']>['delete']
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
  const mutationDefaults = getDeleteApiV1ConfigInstanceLogoLogoTypeMutationOptions<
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

export function getApiV1CustomPagesHomepageInstanceQueryKey() {
  return ['api', '/api/v1/custom-pages/homepage/instance'] as const
}

export function getApiV1CustomPagesHomepageInstanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomPagesHomepageInstanceQueryKey>
  >({
    queryKey: getApiV1CustomPagesHomepageInstanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['custom-pages'].homepage.instance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CustomPagesHomepageInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomPagesHomepageInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CustomPagesHomepageInstanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CustomPagesHomepageInstance<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CustomPagesHomepageInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CustomPagesHomepageInstanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1CustomPagesHomepageInstanceMutationKey() {
  return ['api', '/api/v1/custom-pages/homepage/instance', 'PUT'] as const
}

export function getPutApiV1CustomPagesHomepageInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>[0]
      options?: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomPagesHomepageInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['custom-pages'].homepage.instance.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CustomPagesHomepageInstance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['custom-pages']['homepage']['instance']['put']>[0]
          options?: Parameters<
            (typeof client.api.v1)['custom-pages']['homepage']['instance']['put']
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
  const mutationDefaults = getPutApiV1CustomPagesHomepageInstanceMutationOptions<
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

export function getPostApiV1JobsPauseMutationKey() {
  return ['api', '/api/v1/jobs/pause', 'POST'] as const
}

export function getPostApiV1JobsPauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.jobs.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.jobs.pause.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.jobs.pause.post>[0]
      options?: Parameters<typeof client.api.v1.jobs.pause.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1JobsPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.jobs.pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1JobsPause<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.jobs.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.jobs.pause.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.jobs.pause.post>[0]
          options?: Parameters<typeof client.api.v1.jobs.pause.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1JobsPauseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1JobsResumeMutationKey() {
  return ['api', '/api/v1/jobs/resume', 'POST'] as const
}

export function getPostApiV1JobsResumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.jobs.resume.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.jobs.resume.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.jobs.resume.post>[0]
      options?: Parameters<typeof client.api.v1.jobs.resume.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1JobsResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.jobs.resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1JobsResume<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.jobs.resume.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.jobs.resume.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.jobs.resume.post>[0]
          options?: Parameters<typeof client.api.v1.jobs.resume.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1JobsResumeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1JobsStateQueryKey(
  params: Parameters<typeof client.api.v1.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/jobs/{state}', params, keyArgs] as const
}

export function getApiV1JobsStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1JobsStateQueryKey>
  >({
    queryKey: getApiV1JobsStateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1JobsState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1JobsStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1JobsStateQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1JobsState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1JobsStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1JobsStateQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1JobsJobTypeJobIdCancelMutationKey() {
  return ['api', '/api/v1/jobs/{jobType}/{jobId}/cancel', 'POST'] as const
}

export function getPostApiV1JobsJobTypeJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.jobs>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1JobsJobTypeJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.jobs(params)(params2).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1JobsJobTypeJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.jobs>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.jobs>>['cancel']['post']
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
  const mutationDefaults = getPostApiV1JobsJobTypeJobIdCancelMutationOptions<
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

export function getApiV1ServerFollowersQueryKey(
  options?: Parameters<typeof client.api.v1.server.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/followers', keyArgs] as const
}

export function getApiV1ServerFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.followers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.server.followers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerFollowersQueryKey>
  >({
    queryKey: getApiV1ServerFollowersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerFollowers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.followers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.followers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ServerFollowersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ServerFollowers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.followers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.followers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.followers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ServerFollowersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1ServerFollowersHandleMutationKey() {
  return ['api', '/api/v1/server/followers/{handle}', 'DELETE'] as const
}

export function getDeleteApiV1ServerFollowersHandleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.followers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ServerFollowersHandleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.followers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ServerFollowersHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.followers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ServerFollowersHandleMutationOptions<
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

export function getPostApiV1ServerFollowersHandleRejectMutationKey() {
  return ['api', '/api/v1/server/followers/{handle}/reject', 'POST'] as const
}

export function getPostApiV1ServerFollowersHandleRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.followers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerFollowersHandleRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server
        .followers(params)
        .reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerFollowersHandleReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.followers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['reject']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.server.followers>['reject']['post']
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
  const mutationDefaults = getPostApiV1ServerFollowersHandleRejectMutationOptions<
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

export function getPostApiV1ServerFollowersHandleAcceptMutationKey() {
  return ['api', '/api/v1/server/followers/{handle}/accept', 'POST'] as const
}

export function getPostApiV1ServerFollowersHandleAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.followers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerFollowersHandleAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server
        .followers(params)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerFollowersHandleAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.followers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.server.followers>['accept']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.server.followers>['accept']['post']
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
  const mutationDefaults = getPostApiV1ServerFollowersHandleAcceptMutationOptions<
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

export function getApiV1ServerFollowingQueryKey(
  options?: Parameters<typeof client.api.v1.server.following.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/following', keyArgs] as const
}

export function getApiV1ServerFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.following.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.server.following.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerFollowingQueryKey>
  >({
    queryKey: getApiV1ServerFollowingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.following.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ServerFollowingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ServerFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.following.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.following.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ServerFollowingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ServerFollowingMutationKey() {
  return ['api', '/api/v1/server/following', 'POST'] as const
}

export function getPostApiV1ServerFollowingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.following.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.following.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.server.following.post>[0]
      options?: Parameters<typeof client.api.v1.server.following.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerFollowingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.following.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.following.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.following.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.server.following.post>[0]
          options?: Parameters<typeof client.api.v1.server.following.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ServerFollowingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ServerFollowingHostOrHandleMutationKey() {
  return ['api', '/api/v1/server/following/{hostOrHandle}', 'DELETE'] as const
}

export function getDeleteApiV1ServerFollowingHostOrHandleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.following>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.following>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.server.following>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ServerFollowingHostOrHandleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.following(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ServerFollowingHostOrHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.following>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.following>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.server.following>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.server.following>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ServerFollowingHostOrHandleMutationOptions<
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

export function getApiV1UsersQueryKey(options?: Parameters<typeof client.api.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users', keyArgs] as const
}

export function getApiV1UsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersQueryKey>
  >({
    queryKey: getApiV1UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1UsersMutationKey() {
  return ['api', '/api/v1/users', 'POST'] as const
}

export function getPostApiV1UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.post>[0]
      options?: Parameters<typeof client.api.v1.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.post>[0]
          options?: Parameters<typeof client.api.v1.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersIdQueryKey(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/{id}', params, keyArgs] as const
}

export function getApiV1UsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersIdQueryKey>
  >({
    queryKey: getApiV1UsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1UsersIdMutationKey() {
  return ['api', '/api/v1/users/{id}', 'PUT'] as const
}

export function getPutApiV1UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1UsersIdMutationKey() {
  return ['api', '/api/v1/users/{id}', 'DELETE'] as const
}

export function getDeleteApiV1UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersIdBlockMutationKey() {
  return ['api', '/api/v1/users/{id}/block', 'POST'] as const
}

export function getPostApiV1UsersIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params).block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['block']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.users>['block']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersIdBlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersIdUnblockMutationKey() {
  return ['api', '/api/v1/users/{id}/unblock', 'POST'] as const
}

export function getPostApiV1UsersIdUnblockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersIdUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params).unblock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['unblock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.users>['unblock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersIdUnblockMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1OauthClientsLocalQueryKey() {
  return ['api', '/api/v1/oauth-clients/local'] as const
}

export function getApiV1OauthClientsLocalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['oauth-clients']['local']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1OauthClientsLocalQueryKey>
  >({
    queryKey: getApiV1OauthClientsLocalQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['oauth-clients'].local.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1OauthClientsLocal<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OauthClientsLocalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['oauth-clients']['local']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1OauthClientsLocalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1OauthClientsLocal<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['oauth-clients']['local']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1OauthClientsLocalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['oauth-clients']['local']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1OauthClientsLocalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1UsersTokenMutationKey() {
  return ['api', '/api/v1/users/token', 'POST'] as const
}

export function getPostApiV1UsersTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.token.post>[0]
      options?: Parameters<typeof client.api.v1.users.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.token.post>[0]
          options?: Parameters<typeof client.api.v1.users.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersRevokeTokenMutationKey() {
  return ['api', '/api/v1/users/revoke-token', 'POST'] as const
}

export function getPostApiV1UsersRevokeTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['revoke-token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users)['revoke-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRevokeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users['revoke-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRevokeToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['revoke-token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.users)['revoke-token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[0]
          options?: Parameters<(typeof client.api.v1.users)['revoke-token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersRevokeTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersIdTokenSessionsQueryKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{id}/token-sessions', params] as const
}

export function getApiV1UsersIdTokenSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersIdTokenSessionsQueryKey>
  >({
    queryKey: getApiV1UsersIdTokenSessionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .users(params)
        ['token-sessions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersIdTokenSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersIdTokenSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1UsersIdTokenSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersIdTokenSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersIdTokenSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['token-sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1UsersIdTokenSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1UsersIdTokenSessionsTokenSessionIdRevokeMutationKey() {
  return ['api', '/api/v1/users/{id}/token-sessions/{tokenSessionId}/revoke', 'POST'] as const
}

export function getPostApiV1UsersIdTokenSessionsTokenSessionIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.users>['token-sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersIdTokenSessionsTokenSessionIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        ['token-sessions'](params2)
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.users>['token-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.users>['token-sessions']>['revoke']['post']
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
  const mutationDefaults = getPostApiV1UsersIdTokenSessionsTokenSessionIdRevokeMutationOptions<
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

export function getPostApiV1UsersAskSendVerifyEmailMutationKey() {
  return ['api', '/api/v1/users/ask-send-verify-email', 'POST'] as const
}

export function getPostApiV1UsersAskSendVerifyEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['ask-send-verify-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users)['ask-send-verify-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersAskSendVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users['ask-send-verify-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersAskSendVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['ask-send-verify-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.users)['ask-send-verify-email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[0]
          options?: Parameters<(typeof client.api.v1.users)['ask-send-verify-email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersAskSendVerifyEmailMutationOptions<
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

export function getPostApiV1UsersRegistrationsAskSendVerifyEmailMutationKey() {
  return ['api', '/api/v1/users/registrations/ask-send-verify-email', 'POST'] as const
}

export function getPostApiV1UsersRegistrationsAskSendVerifyEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegistrationsAskSendVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.registrations['ask-send-verify-email'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegistrationsAskSendVerifyEmail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
          >[0]
          options?: Parameters<
            (typeof client.api.v1.users.registrations)['ask-send-verify-email']['post']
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
  const mutationDefaults = getPostApiV1UsersRegistrationsAskSendVerifyEmailMutationOptions<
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

export function getPostApiV1UsersIdVerifyEmailMutationKey() {
  return ['api', '/api/v1/users/{id}/verify-email', 'POST'] as const
}

export function getPostApiV1UsersIdVerifyEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['verify-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['verify-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersIdVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params)['verify-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersIdVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['verify-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['verify-email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.users>['verify-email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersIdVerifyEmailMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1UsersRegistrationsRegistrationIdVerifyEmailMutationKey() {
  return ['api', '/api/v1/users/registrations/{registrationId}/verify-email', 'POST'] as const
}

export function getPostApiV1UsersRegistrationsRegistrationIdVerifyEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegistrationsRegistrationIdVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users
        .registrations(params)
        ['verify-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegistrationsRegistrationIdVerifyEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users.registrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users.registrations>['verify-email']['post']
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
  const mutationDefaults = getPostApiV1UsersRegistrationsRegistrationIdVerifyEmailMutationOptions<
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

export function getPostApiV1UsersAskResetPasswordMutationKey() {
  return ['api', '/api/v1/users/ask-reset-password', 'POST'] as const
}

export function getPostApiV1UsersAskResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['ask-reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users)['ask-reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersAskResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users['ask-reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersAskResetPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users)['ask-reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.users)['ask-reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[0]
          options?: Parameters<(typeof client.api.v1.users)['ask-reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersAskResetPasswordMutationOptions<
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

export function getPostApiV1UsersIdResetPasswordMutationKey() {
  return ['api', '/api/v1/users/{id}/reset-password', 'POST'] as const
}

export function getPostApiV1UsersIdResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersIdResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        ['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersIdResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.users>['reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersIdResetPasswordMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1UsersIdTwoFactorRequestMutationKey() {
  return ['api', '/api/v1/users/{id}/two-factor/request', 'POST'] as const
}

export function getPostApiV1UsersIdTwoFactorRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersIdTwoFactorRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        ['two-factor'].request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersIdTwoFactorRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users>['two-factor']['request']['post']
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
  const mutationDefaults = getPostApiV1UsersIdTwoFactorRequestMutationOptions<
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

export function getPostApiV1UsersIdTwoFactorConfirmRequestMutationKey() {
  return ['api', '/api/v1/users/{id}/two-factor/confirm-request', 'POST'] as const
}

export function getPostApiV1UsersIdTwoFactorConfirmRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersIdTwoFactorConfirmRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        ['two-factor']['confirm-request'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersIdTwoFactorConfirmRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users>['two-factor']['confirm-request']['post']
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
  const mutationDefaults = getPostApiV1UsersIdTwoFactorConfirmRequestMutationOptions<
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

export function getPostApiV1UsersIdTwoFactorDisableMutationKey() {
  return ['api', '/api/v1/users/{id}/two-factor/disable', 'POST'] as const
}

export function getPostApiV1UsersIdTwoFactorDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersIdTwoFactorDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        ['two-factor'].disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersIdTwoFactorDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users>['two-factor']['disable']['post']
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
  const mutationDefaults = getPostApiV1UsersIdTwoFactorDisableMutationOptions<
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

export function getPutApiV1UsersUserIdImportsImportResumableMutationKey() {
  return ['api', '/api/v1/users/{userId}/imports/import-resumable', 'PUT'] as const
}

export function getPutApiV1UsersUserIdImportsImportResumableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1UsersUserIdImportsImportResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .imports['import-resumable'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1UsersUserIdImportsImportResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['put']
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
  const mutationDefaults = getPutApiV1UsersUserIdImportsImportResumableMutationOptions<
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

export function getPostApiV1UsersUserIdImportsImportResumableMutationKey() {
  return ['api', '/api/v1/users/{userId}/imports/import-resumable', 'POST'] as const
}

export function getPostApiV1UsersUserIdImportsImportResumableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdImportsImportResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .imports['import-resumable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersUserIdImportsImportResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['post']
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
  const mutationDefaults = getPostApiV1UsersUserIdImportsImportResumableMutationOptions<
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

export function getDeleteApiV1UsersUserIdImportsImportResumableMutationKey() {
  return ['api', '/api/v1/users/{userId}/imports/import-resumable', 'DELETE'] as const
}

export function getDeleteApiV1UsersUserIdImportsImportResumableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersUserIdImportsImportResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .imports['import-resumable'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersUserIdImportsImportResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.users>['imports']['import-resumable']['delete']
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
  const mutationDefaults = getDeleteApiV1UsersUserIdImportsImportResumableMutationOptions<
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

export function getApiV1UsersUserIdImportsLatestQueryKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{userId}/imports/latest', params] as const
}

export function getApiV1UsersUserIdImportsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersUserIdImportsLatestQueryKey>
  >({
    queryKey: getApiV1UsersUserIdImportsLatestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .imports.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersUserIdImportsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersUserIdImportsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1UsersUserIdImportsLatestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersUserIdImportsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersUserIdImportsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['imports']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1UsersUserIdImportsLatestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1UsersUserIdExportsRequestMutationKey() {
  return ['api', '/api/v1/users/{userId}/exports/request', 'POST'] as const
}

export function getPostApiV1UsersUserIdExportsRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdExportsRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params).exports.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersUserIdExportsRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.users>['exports']['request']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users>['exports']['request']['post']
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
  const mutationDefaults = getPostApiV1UsersUserIdExportsRequestMutationOptions<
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

export function getApiV1UsersUserIdExportsQueryKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{userId}/exports', params] as const
}

export function getApiV1UsersUserIdExportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['exports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersUserIdExportsQueryKey>
  >({
    queryKey: getApiV1UsersUserIdExportsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .exports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersUserIdExports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersUserIdExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1UsersUserIdExportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersUserIdExports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersUserIdExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1UsersUserIdExportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1UsersUserIdExportsIdMutationKey() {
  return ['api', '/api/v1/users/{userId}/exports/{id}', 'DELETE'] as const
}

export function getDeleteApiV1UsersUserIdExportsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.users>['exports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersUserIdExportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .exports(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersUserIdExportsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.users>['exports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.users>['exports']>['delete']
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
  const mutationDefaults = getDeleteApiV1UsersUserIdExportsIdMutationOptions<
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

export function getApiV1UsersMeQueryKey() {
  return ['api', '/api/v1/users/me'] as const
}

export function getApiV1UsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeQueryKey>
  >({
    queryKey: getApiV1UsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1UsersMeMutationKey() {
  return ['api', '/api/v1/users/me', 'PUT'] as const
}

export function getPutApiV1UsersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.me.put>[0]
      options?: Parameters<typeof client.api.v1.users.me.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1UsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.me.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.me.put>[0]
          options?: Parameters<typeof client.api.v1.users.me.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1UsersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1UsersMeMutationKey() {
  return ['api', '/api/v1/users/me', 'DELETE'] as const
}

export function getDeleteApiV1UsersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.users.me.delete>[0]
      options?: Parameters<typeof client.api.v1.users.me.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.me.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.users.me.delete>[0]
          options?: Parameters<typeof client.api.v1.users.me.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1UsersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersMeVideosCommentsQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.videos.comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/videos/comments', keyArgs] as const
}

export function getApiV1UsersMeVideosCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.me.videos.comments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeVideosCommentsQueryKey>
  >({
    queryKey: getApiV1UsersMeVideosCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.videos.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeVideosComments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideosCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.videos.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeVideosCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeVideosComments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.videos.comments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideosCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.videos.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeVideosCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1UsersMeVideosImportsQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.videos.imports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/videos/imports', keyArgs] as const
}

export function getApiV1UsersMeVideosImportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.me.videos.imports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeVideosImportsQueryKey>
  >({
    queryKey: getApiV1UsersMeVideosImportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.videos.imports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeVideosImports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideosImportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.videos.imports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeVideosImportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeVideosImports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.videos.imports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideosImportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.videos.imports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeVideosImportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1UsersMeVideoQuotaUsedQueryKey() {
  return ['api', '/api/v1/users/me/video-quota-used'] as const
}

export function getApiV1UsersMeVideoQuotaUsedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.users.me)['video-quota-used']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeVideoQuotaUsedQueryKey>
  >({
    queryKey: getApiV1UsersMeVideoQuotaUsedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me['video-quota-used'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeVideoQuotaUsed<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideoQuotaUsedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.users.me)['video-quota-used']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeVideoQuotaUsedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeVideoQuotaUsed<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.users.me)['video-quota-used']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideoQuotaUsedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.users.me)['video-quota-used']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeVideoQuotaUsedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1UsersMeVideosVideoIdOrUUIDRatingQueryKey(
  params: Parameters<typeof client.api.v1.users.me.videos>[0],
) {
  return ['api', '/api/v1/users/me/videos/{videoIdOrUUID}/rating', params] as const
}

export function getApiV1UsersMeVideosVideoIdOrUUIDRatingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeVideosVideoIdOrUUIDRatingQueryKey>
  >({
    queryKey: getApiV1UsersMeVideosVideoIdOrUUIDRatingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me
        .videos(params)
        .rating.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeVideosVideoIdOrUUIDRating<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideosVideoIdOrUUIDRatingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1UsersMeVideosVideoIdOrUUIDRatingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeVideosVideoIdOrUUIDRating<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideosVideoIdOrUUIDRatingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users.me.videos>['rating']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1UsersMeVideosVideoIdOrUUIDRatingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1UsersMeVideosQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/videos', keyArgs] as const
}

export function getApiV1UsersMeVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.users.me.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeVideosQueryKey>
  >({
    queryKey: getApiV1UsersMeVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1UsersMeSubscriptionsQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/subscriptions', keyArgs] as const
}

export function getApiV1UsersMeSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.me.subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeSubscriptionsQueryKey>
  >({
    queryKey: getApiV1UsersMeSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1UsersMeSubscriptionsMutationKey() {
  return ['api', '/api/v1/users/me/subscriptions', 'POST'] as const
}

export function getPostApiV1UsersMeSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.me.subscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMeSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersMeSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.me.subscriptions.post>[0]
          options?: Parameters<typeof client.api.v1.users.me.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersMeSubscriptionsMutationOptions<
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

export function getApiV1UsersMeSubscriptionsExistQueryKey(
  options: Parameters<typeof client.api.v1.users.me.subscriptions.exist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/subscriptions/exist', keyArgs] as const
}

export function getApiV1UsersMeSubscriptionsExistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.users.me.subscriptions.exist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeSubscriptionsExistQueryKey>
  >({
    queryKey: getApiV1UsersMeSubscriptionsExistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.subscriptions.exist.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeSubscriptionsExist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeSubscriptionsExistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.users.me.subscriptions.exist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1UsersMeSubscriptionsExistQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeSubscriptionsExist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.exist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeSubscriptionsExistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.users.me.subscriptions.exist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1UsersMeSubscriptionsExistQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1UsersMeSubscriptionsVideosQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.subscriptions.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/subscriptions/videos', keyArgs] as const
}

export function getApiV1UsersMeSubscriptionsVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.me.subscriptions.videos.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeSubscriptionsVideosQueryKey>
  >({
    queryKey: getApiV1UsersMeSubscriptionsVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.subscriptions.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeSubscriptionsVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeSubscriptionsVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.subscriptions.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1UsersMeSubscriptionsVideosQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeSubscriptionsVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.subscriptions.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeSubscriptionsVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.subscriptions.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1UsersMeSubscriptionsVideosQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1UsersMeSubscriptionsSubscriptionHandleQueryKey(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
) {
  return ['api', '/api/v1/users/me/subscriptions/{subscriptionHandle}', params] as const
}

export function getApiV1UsersMeSubscriptionsSubscriptionHandleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeSubscriptionsSubscriptionHandleQueryKey>
  >({
    queryKey: getApiV1UsersMeSubscriptionsSubscriptionHandleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeSubscriptionsSubscriptionHandle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeSubscriptionsSubscriptionHandleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1UsersMeSubscriptionsSubscriptionHandleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeSubscriptionsSubscriptionHandle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeSubscriptionsSubscriptionHandleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1UsersMeSubscriptionsSubscriptionHandleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1UsersMeSubscriptionsSubscriptionHandleMutationKey() {
  return ['api', '/api/v1/users/me/subscriptions/{subscriptionHandle}', 'DELETE'] as const
}

export function getDeleteApiV1UsersMeSubscriptionsSubscriptionHandleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users.me.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersMeSubscriptionsSubscriptionHandleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me
        .subscriptions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersMeSubscriptionsSubscriptionHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users.me.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.users.me.subscriptions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1UsersMeSubscriptionsSubscriptionHandleMutationOptions<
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

export function getApiV1UsersMeNotificationsQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/notifications', keyArgs] as const
}

export function getApiV1UsersMeNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.me.notifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeNotificationsQueryKey>
  >({
    queryKey: getApiV1UsersMeNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.notifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1UsersMeNotificationsReadMutationKey() {
  return ['api', '/api/v1/users/me/notifications/read', 'POST'] as const
}

export function getPostApiV1UsersMeNotificationsReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.read.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.notifications.read.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.me.notifications.read.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.notifications.read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMeNotificationsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.notifications.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersMeNotificationsRead<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.notifications.read.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.notifications.read.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.me.notifications.read.post>[0]
          options?: Parameters<typeof client.api.v1.users.me.notifications.read.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersMeNotificationsReadMutationOptions<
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

export function getPostApiV1UsersMeNotificationsReadAllMutationKey() {
  return ['api', '/api/v1/users/me/notifications/read-all', 'POST'] as const
}

export function getPostApiV1UsersMeNotificationsReadAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me.notifications)['read-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me.notifications)['read-all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMeNotificationsReadAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.notifications['read-all'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersMeNotificationsReadAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me.notifications)['read-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.users.me.notifications)['read-all']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[0]
          options?: Parameters<(typeof client.api.v1.users.me.notifications)['read-all']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersMeNotificationsReadAllMutationOptions<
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

export function getPutApiV1UsersMeNotificationSettingsMutationKey() {
  return ['api', '/api/v1/users/me/notification-settings', 'PUT'] as const
}

export function getPutApiV1UsersMeNotificationSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['notification-settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me)['notification-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[0]
      options?: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1UsersMeNotificationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me['notification-settings'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1UsersMeNotificationSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['notification-settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.users.me)['notification-settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[0]
          options?: Parameters<(typeof client.api.v1.users.me)['notification-settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1UsersMeNotificationSettingsMutationOptions<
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

export function getPostApiV1UsersMeNewFeatureInfoReadMutationKey() {
  return ['api', '/api/v1/users/me/new-feature-info/read', 'POST'] as const
}

export function getPostApiV1UsersMeNewFeatureInfoReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>[0]
      options?: Parameters<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMeNewFeatureInfoReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me['new-feature-info'].read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersMeNewFeatureInfoRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.users.me)['new-feature-info']['read']['post']>[0]
          options?: Parameters<
            (typeof client.api.v1.users.me)['new-feature-info']['read']['post']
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
  const mutationDefaults = getPostApiV1UsersMeNewFeatureInfoReadMutationOptions<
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

export function getApiV1UsersMeHistoryVideosQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.history.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/history/videos', keyArgs] as const
}

export function getApiV1UsersMeHistoryVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.me.history.videos.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeHistoryVideosQueryKey>
  >({
    queryKey: getApiV1UsersMeHistoryVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.history.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeHistoryVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeHistoryVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.history.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeHistoryVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeHistoryVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeHistoryVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.history.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeHistoryVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1UsersMeHistoryVideosVideoIdOrUUIDMutationKey() {
  return ['api', '/api/v1/users/me/history/videos/{videoIdOrUUID}', 'DELETE'] as const
}

export function getDeleteApiV1UsersMeHistoryVideosVideoIdOrUUIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users.me.history.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersMeHistoryVideosVideoIdOrUUIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.history
        .videos(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersMeHistoryVideosVideoIdOrUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users.me.history.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.users.me.history.videos>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users.me.history.videos>['delete']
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
  const mutationDefaults = getDeleteApiV1UsersMeHistoryVideosVideoIdOrUUIDMutationOptions<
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

export function getPostApiV1UsersMeHistoryVideosRemoveMutationKey() {
  return ['api', '/api/v1/users/me/history/videos/remove', 'POST'] as const
}

export function getPostApiV1UsersMeHistoryVideosRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMeHistoryVideosRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.history.videos.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersMeHistoryVideosRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.history.videos.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[0]
          options?: Parameters<typeof client.api.v1.users.me.history.videos.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersMeHistoryVideosRemoveMutationOptions<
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

export function getPostApiV1UsersMeAvatarPickMutationKey() {
  return ['api', '/api/v1/users/me/avatar/pick', 'POST'] as const
}

export function getPostApiV1UsersMeAvatarPickMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.avatar.pick.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.avatar.pick.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMeAvatarPickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.avatar.pick.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersMeAvatarPick<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.avatar.pick.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.avatar.pick.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[0]
          options?: Parameters<typeof client.api.v1.users.me.avatar.pick.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersMeAvatarPickMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1UsersMeAvatarMutationKey() {
  return ['api', '/api/v1/users/me/avatar', 'DELETE'] as const
}

export function getDeleteApiV1UsersMeAvatarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.avatar.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.avatar.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.users.me.avatar.delete>[0]
      options?: Parameters<typeof client.api.v1.users.me.avatar.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersMeAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.avatar.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersMeAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.avatar.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.avatar.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.users.me.avatar.delete>[0]
          options?: Parameters<typeof client.api.v1.users.me.avatar.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1UsersMeAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersRegisterMutationKey() {
  return ['api', '/api/v1/users/register', 'POST'] as const
}

export function getPostApiV1UsersRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.register.post>[0]
      options?: Parameters<typeof client.api.v1.users.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.register.post>[0]
          options?: Parameters<typeof client.api.v1.users.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersRegistrationsRequestMutationKey() {
  return ['api', '/api/v1/users/registrations/request', 'POST'] as const
}

export function getPostApiV1UsersRegistrationsRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.request.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.registrations.request.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.registrations.request.post>[0]
      options?: Parameters<typeof client.api.v1.users.registrations.request.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegistrationsRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.registrations.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegistrationsRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.request.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.registrations.request.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.registrations.request.post>[0]
          options?: Parameters<typeof client.api.v1.users.registrations.request.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersRegistrationsRequestMutationOptions<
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

export function getPostApiV1UsersRegistrationsRegistrationIdAcceptMutationKey() {
  return ['api', '/api/v1/users/registrations/{registrationId}/accept', 'POST'] as const
}

export function getPostApiV1UsersRegistrationsRegistrationIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users.registrations>['accept']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegistrationsRegistrationIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users
        .registrations(params)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegistrationsRegistrationIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users.registrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.users.registrations>['accept']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.users.registrations>['accept']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users.registrations>['accept']['post']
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
  const mutationDefaults = getPostApiV1UsersRegistrationsRegistrationIdAcceptMutationOptions<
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

export function getPostApiV1UsersRegistrationsRegistrationIdRejectMutationKey() {
  return ['api', '/api/v1/users/registrations/{registrationId}/reject', 'POST'] as const
}

export function getPostApiV1UsersRegistrationsRegistrationIdRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users.registrations>['reject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegistrationsRegistrationIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users
        .registrations(params)
        .reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegistrationsRegistrationIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users.registrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.users.registrations>['reject']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.users.registrations>['reject']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users.registrations>['reject']['post']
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
  const mutationDefaults = getPostApiV1UsersRegistrationsRegistrationIdRejectMutationOptions<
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

export function getDeleteApiV1UsersRegistrationsRegistrationIdMutationKey() {
  return ['api', '/api/v1/users/registrations/{registrationId}', 'DELETE'] as const
}

export function getDeleteApiV1UsersRegistrationsRegistrationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersRegistrationsRegistrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.registrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersRegistrationsRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users.registrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.users.registrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.users.registrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1UsersRegistrationsRegistrationIdMutationOptions<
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

export function getApiV1UsersRegistrationsQueryKey(
  options?: Parameters<typeof client.api.v1.users.registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/registrations', keyArgs] as const
}

export function getApiV1UsersRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.registrations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersRegistrationsQueryKey>
  >({
    queryKey: getApiV1UsersRegistrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersRegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersRegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideosOwnershipQueryKey(
  options?: Parameters<typeof client.api.v1.videos.ownership.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/ownership', keyArgs] as const
}

export function getApiV1VideosOwnershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.videos.ownership.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosOwnershipQueryKey>
  >({
    queryKey: getApiV1VideosOwnershipQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos.ownership.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosOwnership<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.ownership.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosOwnershipQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosOwnership<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.ownership.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.ownership.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosOwnershipQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1VideosOwnershipIdAcceptMutationKey() {
  return ['api', '/api/v1/videos/ownership/{id}/accept', 'POST'] as const
}

export function getPostApiV1VideosOwnershipIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos.ownership>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosOwnershipIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos
        .ownership(params)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosOwnershipIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos.ownership>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.videos.ownership>['accept']['post']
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
  const mutationDefaults = getPostApiV1VideosOwnershipIdAcceptMutationOptions<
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

export function getPostApiV1VideosOwnershipIdRefuseMutationKey() {
  return ['api', '/api/v1/videos/ownership/{id}/refuse', 'POST'] as const
}

export function getPostApiV1VideosOwnershipIdRefuseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos.ownership>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosOwnershipIdRefuseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos
        .ownership(params)
        .refuse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosOwnershipIdRefuse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos.ownership>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.videos.ownership>['refuse']['post']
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
  const mutationDefaults = getPostApiV1VideosOwnershipIdRefuseMutationOptions<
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

export function getDeleteApiV1VideosOwnershipIdMutationKey() {
  return ['api', '/api/v1/videos/ownership/{id}', 'DELETE'] as const
}

export function getDeleteApiV1VideosOwnershipIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos.ownership>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosOwnershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos.ownership(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosOwnershipId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos.ownership>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.ownership>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos.ownership>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideosOwnershipIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1VideosVideoIdOrUUIDOwnershipQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['ownership']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{videoIdOrUUID}/ownership', params, keyArgs] as const
}

export function getApiV1VideosVideoIdOrUUIDOwnershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['ownership']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosVideoIdOrUUIDOwnershipQueryKey>
  >({
    queryKey: getApiV1VideosVideoIdOrUUIDOwnershipQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .ownership.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosVideoIdOrUUIDOwnership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosVideoIdOrUUIDOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['ownership']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosVideoIdOrUUIDOwnershipQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosVideoIdOrUUIDOwnership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['ownership']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosVideoIdOrUUIDOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['ownership']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosVideoIdOrUUIDOwnershipQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideosVideoIdOrUUIDGiveOwnershipMutationKey() {
  return ['api', '/api/v1/videos/{videoIdOrUUID}/give-ownership', 'POST'] as const
}

export function getPostApiV1VideosVideoIdOrUUIDGiveOwnershipMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosVideoIdOrUUIDGiveOwnershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        ['give-ownership'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosVideoIdOrUUIDGiveOwnership<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['give-ownership']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosVideoIdOrUUIDGiveOwnershipMutationOptions<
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

export function getApiV1VideoChannelsOwnershipQueryKey(
  options?: Parameters<(typeof client.api.v1)['video-channels']['ownership']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/ownership', keyArgs] as const
}

export function getApiV1VideoChannelsOwnershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['video-channels']['ownership']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsOwnershipQueryKey>
  >({
    queryKey: getApiV1VideoChannelsOwnershipQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'].ownership.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannelsOwnership<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['video-channels']['ownership']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoChannelsOwnershipQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannelsOwnership<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-channels']['ownership']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['video-channels']['ownership']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoChannelsOwnershipQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideoChannelsOwnershipIdAcceptMutationKey() {
  return ['api', '/api/v1/video-channels/ownership/{id}/accept', 'POST'] as const
}

export function getPostApiV1VideoChannelsOwnershipIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsOwnershipIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels']
        .ownership(params)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['accept']['post']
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
  const mutationDefaults = getPostApiV1VideoChannelsOwnershipIdAcceptMutationOptions<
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

export function getPostApiV1VideoChannelsOwnershipIdRefuseMutationKey() {
  return ['api', '/api/v1/video-channels/ownership/{id}/refuse', 'POST'] as const
}

export function getPostApiV1VideoChannelsOwnershipIdRefuseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsOwnershipIdRefuseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels']
        .ownership(params)
        .refuse.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['refuse']['post']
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
  const mutationDefaults = getPostApiV1VideoChannelsOwnershipIdRefuseMutationOptions<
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

export function getDeleteApiV1VideoChannelsOwnershipIdMutationKey() {
  return ['api', '/api/v1/video-channels/ownership/{id}', 'DELETE'] as const
}

export function getDeleteApiV1VideoChannelsOwnershipIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideoChannelsOwnershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels']
        .ownership(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideoChannelsOwnershipId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']['ownership']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']['ownership']>['delete']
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
  const mutationDefaults = getDeleteApiV1VideoChannelsOwnershipIdMutationOptions<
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

export function getApiV1VideoChannelsChannelHandleOwnershipQueryKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/ownership', params, keyArgs] as const
}

export function getApiV1VideoChannelsChannelHandleOwnershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsChannelHandleOwnershipQueryKey>
  >({
    queryKey: getApiV1VideoChannelsChannelHandleOwnershipQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'](params).ownership.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannelsChannelHandleOwnership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoChannelsChannelHandleOwnershipQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannelsChannelHandleOwnership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleOwnershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['ownership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoChannelsChannelHandleOwnershipQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideoChannelsChannelHandleGiveOwnershipMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/give-ownership', 'POST'] as const
}

export function getPostApiV1VideoChannelsChannelHandleGiveOwnershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsChannelHandleGiveOwnershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params)['give-ownership'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoChannelsChannelHandleGiveOwnership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['give-ownership']['post']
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
  const mutationDefaults = getPostApiV1VideoChannelsChannelHandleGiveOwnershipMutationOptions<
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

export function getPostApiV1VideosIdTokenMutationKey() {
  return ['api', '/api/v1/videos/{id}/token', 'POST'] as const
}

export function getPostApiV1VideosIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosIdTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VideosIdStudioEditMutationKey() {
  return ['api', '/api/v1/videos/{id}/studio/edit', 'POST'] as const
}

export function getPostApiV1VideosIdStudioEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdStudioEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).studio.edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdStudioEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['studio']['edit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosIdStudioEditMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1VideosIdDuplicateMutationKey() {
  return ['api', '/api/v1/videos/{id}/duplicate', 'POST'] as const
}

export function getPostApiV1VideosIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['duplicate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosIdDuplicateMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1VideosQueryKey(options?: Parameters<typeof client.api.v1.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos', keyArgs] as const
}

export function getApiV1VideosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosQueryKey>
  >({
    queryKey: getApiV1VideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Videos<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Videos<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1RecommendationsVideosQueryKey(
  options?: Parameters<typeof client.api.v1.recommendations.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recommendations/videos', keyArgs] as const
}

export function getApiV1RecommendationsVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.recommendations.videos.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RecommendationsVideosQueryKey>
  >({
    queryKey: getApiV1RecommendationsVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.recommendations.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1RecommendationsVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RecommendationsVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.recommendations.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1RecommendationsVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1RecommendationsVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.recommendations.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RecommendationsVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.recommendations.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1RecommendationsVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideosCategoriesQueryKey() {
  return ['api', '/api/v1/videos/categories'] as const
}

export function getApiV1VideosCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.videos.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosCategoriesQueryKey>
  >({
    queryKey: getApiV1VideosCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideosLicencesQueryKey() {
  return ['api', '/api/v1/videos/licences'] as const
}

export function getApiV1VideosLicencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.videos.licences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosLicencesQueryKey>
  >({
    queryKey: getApiV1VideosLicencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos.licences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosLicences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosLicencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.licences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosLicencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosLicences<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.licences.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosLicencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.licences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosLicencesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideosLanguagesQueryKey(
  options?: Parameters<typeof client.api.v1.videos.languages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/languages', keyArgs] as const
}

export function getApiV1VideosLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.videos.languages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosLanguagesQueryKey>
  >({
    queryKey: getApiV1VideosLanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosLanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosLanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.languages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideosPrivaciesQueryKey() {
  return ['api', '/api/v1/videos/privacies'] as const
}

export function getApiV1VideosPrivaciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.videos.privacies.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosPrivaciesQueryKey>
  >({
    queryKey: getApiV1VideosPrivaciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos.privacies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosPrivacies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosPrivaciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.privacies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosPrivaciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosPrivacies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.privacies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosPrivaciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.privacies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosPrivaciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideosIdQueryKey(params: Parameters<typeof client.api.v1.videos>[0]) {
  return ['api', '/api/v1/videos/{id}', params] as const
}

export function getApiV1VideosIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdQueryKey>
  >({
    queryKey: getApiV1VideosIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1VideosIdMutationKey() {
  return ['api', '/api/v1/videos/{id}', 'PUT'] as const
}

export function getPutApiV1VideosIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideosIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1VideosIdMutationKey() {
  return ['api', '/api/v1/videos/{id}', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideosIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VideosIdViewsMutationKey() {
  return ['api', '/api/v1/videos/{id}/views', 'POST'] as const
}

export function getPostApiV1VideosIdViewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['views']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).views.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['views']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['views']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosIdViewsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1VideosIdStatsOverallQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/stats/overall', params, keyArgs] as const
}

export function getApiV1VideosIdStatsOverallQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdStatsOverallQueryKey>
  >({
    queryKey: getApiV1VideosIdStatsOverallQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .stats.overall.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdStatsOverall<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStatsOverallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdStatsOverallQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdStatsOverall<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStatsOverallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['overall']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdStatsOverallQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdStatsUserAgentQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/stats/user-agent', params, keyArgs] as const
}

export function getApiV1VideosIdStatsUserAgentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdStatsUserAgentQueryKey>
  >({
    queryKey: getApiV1VideosIdStatsUserAgentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .stats['user-agent'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdStatsUserAgent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStatsUserAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdStatsUserAgentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdStatsUserAgent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStatsUserAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['user-agent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdStatsUserAgentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdStatsRetentionQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/stats/retention', params] as const
}

export function getApiV1VideosIdStatsRetentionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdStatsRetentionQueryKey>
  >({
    queryKey: getApiV1VideosIdStatsRetentionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .stats.retention.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdStatsRetention<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStatsRetentionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdStatsRetentionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdStatsRetention<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStatsRetentionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['retention']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdStatsRetentionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdStatsTimeseriesMetricQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/stats/timeseries/{metric}', params, params2, keyArgs] as const
}

export function getApiV1VideosIdStatsTimeseriesMetricQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdStatsTimeseriesMetricQueryKey>
  >({
    queryKey: getApiV1VideosIdStatsTimeseriesMetricQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .stats.timeseries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdStatsTimeseriesMetric<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStatsTimeseriesMetricQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdStatsTimeseriesMetricQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdStatsTimeseriesMetric<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStatsTimeseriesMetricQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['stats']['timeseries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdStatsTimeseriesMetricQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideosUploadMutationKey() {
  return ['api', '/api/v1/videos/upload', 'POST'] as const
}

export function getPostApiV1VideosUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.videos.upload.post>[0]
      options?: Parameters<typeof client.api.v1.videos.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.upload.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.videos.upload.post>[0]
          options?: Parameters<typeof client.api.v1.videos.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1VideosUploadResumableMutationKey() {
  return ['api', '/api/v1/videos/upload-resumable', 'PUT'] as const
}

export function getPutApiV1VideosUploadResumableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[0]
      options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosUploadResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos['upload-resumable'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosUploadResumable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[0]
          options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideosUploadResumableMutationOptions<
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

export function getPostApiV1VideosUploadResumableMutationKey() {
  return ['api', '/api/v1/videos/upload-resumable', 'POST'] as const
}

export function getPostApiV1VideosUploadResumableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[0]
      options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosUploadResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos['upload-resumable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosUploadResumable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[0]
          options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosUploadResumableMutationOptions<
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

export function getDeleteApiV1VideosUploadResumableMutationKey() {
  return ['api', '/api/v1/videos/upload-resumable', 'DELETE'] as const
}

export function getDeleteApiV1VideosUploadResumableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[0]
      options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosUploadResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos['upload-resumable'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosUploadResumable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.videos)['upload-resumable']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[0]
          options: Parameters<(typeof client.api.v1.videos)['upload-resumable']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideosUploadResumableMutationOptions<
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

export function getPostApiV1VideosImportsMutationKey() {
  return ['api', '/api/v1/videos/imports', 'POST'] as const
}

export function getPostApiV1VideosImportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.imports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.videos.imports.post>[0]
      options?: Parameters<typeof client.api.v1.videos.imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos.imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosImports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.imports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.videos.imports.post>[0]
          options?: Parameters<typeof client.api.v1.videos.imports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VideosImportsIdCancelMutationKey() {
  return ['api', '/api/v1/videos/imports/{id}/cancel', 'POST'] as const
}

export function getPostApiV1VideosImportsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos.imports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosImportsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos.imports(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosImportsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos.imports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosImportsIdCancelMutationOptions<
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

export function getPostApiV1VideosImportsIdRetryMutationKey() {
  return ['api', '/api/v1/videos/imports/{id}/retry', 'POST'] as const
}

export function getPostApiV1VideosImportsIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos.imports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosImportsIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos.imports(params).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosImportsIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos.imports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['retry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosImportsIdRetryMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1VideosIdImportRetryMutationKey() {
  return ['api', '/api/v1/videos/{id}/import/retry', 'POST'] as const
}

export function getPostApiV1VideosIdImportRetryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdImportRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).import.retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdImportRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos>['import']['retry']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.videos>['import']['retry']['post']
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
  const mutationDefaults = getPostApiV1VideosIdImportRetryMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1VideosImportsIdMutationKey() {
  return ['api', '/api/v1/videos/imports/{id}', 'DELETE'] as const
}

export function getDeleteApiV1VideosImportsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos.imports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosImportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos.imports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosImportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos.imports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.imports>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos.imports>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideosImportsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1VideosLiveMutationKey() {
  return ['api', '/api/v1/videos/live', 'POST'] as const
}

export function getPostApiV1VideosLiveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.live.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.live.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.videos.live.post>[0]
      options?: Parameters<typeof client.api.v1.videos.live.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosLiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos.live.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosLive<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.live.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.live.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.videos.live.post>[0]
          options?: Parameters<typeof client.api.v1.videos.live.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosLiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1VideosLiveIdQueryKey(
  params: Parameters<typeof client.api.v1.videos.live>[0],
) {
  return ['api', '/api/v1/videos/live/{id}', params] as const
}

export function getApiV1VideosLiveIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosLiveIdQueryKey>
  >({
    queryKey: getApiV1VideosLiveIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos
        .live(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosLiveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosLiveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosLiveIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosLiveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosLiveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosLiveIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1VideosLiveIdMutationKey() {
  return ['api', '/api/v1/videos/live/{id}', 'PUT'] as const
}

export function getPutApiV1VideosLiveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos.live>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosLiveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos.live(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosLiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideosLiveIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1VideosLiveIdSessionsQueryKey(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/live/{id}/sessions', params, keyArgs] as const
}

export function getApiV1VideosLiveIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosLiveIdSessionsQueryKey>
  >({
    queryKey: getApiV1VideosLiveIdSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos
        .live(params)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosLiveIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosLiveIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosLiveIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosLiveIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos.live>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosLiveIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos.live>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosLiveIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdLiveSessionQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/live-session', params] as const
}

export function getApiV1VideosIdLiveSessionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['live-session']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdLiveSessionQueryKey>
  >({
    queryKey: getApiV1VideosIdLiveSessionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        ['live-session'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdLiveSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdLiveSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['live-session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdLiveSessionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdLiveSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['live-session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdLiveSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['live-session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdLiveSessionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdSourceQueryKey(params: Parameters<typeof client.api.v1.videos>[0]) {
  return ['api', '/api/v1/videos/{id}/source', params] as const
}

export function getApiV1VideosIdSourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdSourceQueryKey>
  >({
    queryKey: getApiV1VideosIdSourceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .source.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdSourceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdSourceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1VideosIdSourceFileMutationKey() {
  return ['api', '/api/v1/videos/{id}/source/file', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdSourceFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdSourceFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).source.file.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosIdSourceFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos>['source']['file']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.videos>['source']['file']['delete']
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
  const mutationDefaults = getDeleteApiV1VideosIdSourceFileMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV1VideosIdSourceReplaceResumableMutationKey() {
  return ['api', '/api/v1/videos/{id}/source/replace-resumable', 'PUT'] as const
}

export function getPutApiV1VideosIdSourceReplaceResumableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosIdSourceReplaceResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .source['replace-resumable'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosIdSourceReplaceResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['put']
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
  const mutationDefaults = getPutApiV1VideosIdSourceReplaceResumableMutationOptions<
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

export function getPostApiV1VideosIdSourceReplaceResumableMutationKey() {
  return ['api', '/api/v1/videos/{id}/source/replace-resumable', 'POST'] as const
}

export function getPostApiV1VideosIdSourceReplaceResumableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdSourceReplaceResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .source['replace-resumable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdSourceReplaceResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['post']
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
  const mutationDefaults = getPostApiV1VideosIdSourceReplaceResumableMutationOptions<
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

export function getDeleteApiV1VideosIdSourceReplaceResumableMutationKey() {
  return ['api', '/api/v1/videos/{id}/source/replace-resumable', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdSourceReplaceResumableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdSourceReplaceResumableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .source['replace-resumable'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosIdSourceReplaceResumable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.videos>['source']['replace-resumable']['delete']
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
  const mutationDefaults = getDeleteApiV1VideosIdSourceReplaceResumableMutationOptions<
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

export function getApiV1UsersMeAbusesQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.abuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/abuses', keyArgs] as const
}

export function getApiV1UsersMeAbusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.users.me.abuses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeAbusesQueryKey>
  >({
    queryKey: getApiV1UsersMeAbusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.abuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeAbuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeAbusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.abuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeAbusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeAbuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.abuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeAbusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.abuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeAbusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AbusesQueryKey(options?: Parameters<typeof client.api.v1.abuses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/abuses', keyArgs] as const
}

export function getApiV1AbusesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abuses.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.abuses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AbusesQueryKey>
  >({
    queryKey: getApiV1AbusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.abuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Abuses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AbusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.abuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AbusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Abuses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.abuses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AbusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.abuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AbusesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1AbusesMutationKey() {
  return ['api', '/api/v1/abuses', 'POST'] as const
}

export function getPostApiV1AbusesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.abuses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.abuses.post>[0]
      options?: Parameters<typeof client.api.v1.abuses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AbusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abuses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Abuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.abuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.abuses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.abuses.post>[0]
          options?: Parameters<typeof client.api.v1.abuses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AbusesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1AbusesAbuseIdMutationKey() {
  return ['api', '/api/v1/abuses/{abuseId}', 'PUT'] as const
}

export function getPutApiV1AbusesAbuseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.abuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AbusesAbuseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abuses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AbusesAbuseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.abuses>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1AbusesAbuseIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1AbusesAbuseIdMutationKey() {
  return ['api', '/api/v1/abuses/{abuseId}', 'DELETE'] as const
}

export function getDeleteApiV1AbusesAbuseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.abuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AbusesAbuseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abuses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AbusesAbuseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.abuses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1AbusesAbuseIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AbusesAbuseIdMessagesQueryKey(
  params: Parameters<typeof client.api.v1.abuses>[0],
) {
  return ['api', '/api/v1/abuses/{abuseId}/messages', params] as const
}

export function getApiV1AbusesAbuseIdMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AbusesAbuseIdMessagesQueryKey>
  >({
    queryKey: getApiV1AbusesAbuseIdMessagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .abuses(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AbusesAbuseIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AbusesAbuseIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AbusesAbuseIdMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AbusesAbuseIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AbusesAbuseIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AbusesAbuseIdMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AbusesAbuseIdMessagesMutationKey() {
  return ['api', '/api/v1/abuses/{abuseId}/messages', 'POST'] as const
}

export function getPostApiV1AbusesAbuseIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.abuses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AbusesAbuseIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.abuses(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AbusesAbuseIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AbusesAbuseIdMessagesMutationOptions<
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

export function getDeleteApiV1AbusesAbuseIdMessagesAbuseMessageIdMutationKey() {
  return ['api', '/api/v1/abuses/{abuseId}/messages/{abuseMessageId}', 'DELETE'] as const
}

export function getDeleteApiV1AbusesAbuseIdMessagesAbuseMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AbusesAbuseIdMessagesAbuseMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .abuses(params)
        .messages(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AbusesAbuseIdMessagesAbuseMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.abuses>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.abuses>['messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.abuses>['messages']>['delete']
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
  const mutationDefaults = getDeleteApiV1AbusesAbuseIdMessagesAbuseMessageIdMutationOptions<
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

export function getPutApiV1VideosIdBlacklistMutationKey() {
  return ['api', '/api/v1/videos/{id}/blacklist', 'PUT'] as const
}

export function getPutApiV1VideosIdBlacklistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosIdBlacklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).blacklist.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosIdBlacklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideosIdBlacklistMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1VideosIdBlacklistMutationKey() {
  return ['api', '/api/v1/videos/{id}/blacklist', 'POST'] as const
}

export function getPostApiV1VideosIdBlacklistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdBlacklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).blacklist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdBlacklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosIdBlacklistMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1VideosIdBlacklistMutationKey() {
  return ['api', '/api/v1/videos/{id}/blacklist', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdBlacklistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdBlacklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).blacklist.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosIdBlacklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['blacklist']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideosIdBlacklistMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1VideosBlacklistQueryKey(
  options?: Parameters<typeof client.api.v1.videos.blacklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/blacklist', keyArgs] as const
}

export function getApiV1VideosBlacklistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.videos.blacklist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosBlacklistQueryKey>
  >({
    queryKey: getApiV1VideosBlacklistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos.blacklist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosBlacklist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosBlacklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.blacklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosBlacklistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosBlacklist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.blacklist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosBlacklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.blacklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosBlacklistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideosIdStoryboardsQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/storyboards', params] as const
}

export function getApiV1VideosIdStoryboardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdStoryboardsQueryKey>
  >({
    queryKey: getApiV1VideosIdStoryboardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .storyboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdStoryboards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStoryboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdStoryboardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdStoryboards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdStoryboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['storyboards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdStoryboardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdCaptionsQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/captions', params] as const
}

export function getApiV1VideosIdCaptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['captions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdCaptionsQueryKey>
  >({
    queryKey: getApiV1VideosIdCaptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .captions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdCaptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdCaptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['captions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdCaptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdCaptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdCaptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['captions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdCaptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideosIdCaptionsGenerateMutationKey() {
  return ['api', '/api/v1/videos/{id}/captions/generate', 'POST'] as const
}

export function getPostApiV1VideosIdCaptionsGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdCaptionsGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .captions.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdCaptionsGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.videos>['captions']['generate']['post']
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
  const mutationDefaults = getPostApiV1VideosIdCaptionsGenerateMutationOptions<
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

export function getPutApiV1VideosIdCaptionsCaptionLanguageMutationKey() {
  return ['api', '/api/v1/videos/{id}/captions/{captionLanguage}', 'PUT'] as const
}

export function getPutApiV1VideosIdCaptionsCaptionLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['captions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosIdCaptionsCaptionLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .captions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosIdCaptionsCaptionLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['captions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['put']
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
  const mutationDefaults = getPutApiV1VideosIdCaptionsCaptionLanguageMutationOptions<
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

export function getDeleteApiV1VideosIdCaptionsCaptionLanguageMutationKey() {
  return ['api', '/api/v1/videos/{id}/captions/{captionLanguage}', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdCaptionsCaptionLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['captions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdCaptionsCaptionLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .captions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosIdCaptionsCaptionLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['captions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['captions']>['delete']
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
  const mutationDefaults = getDeleteApiV1VideosIdCaptionsCaptionLanguageMutationOptions<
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

export function getApiV1VideosIdChaptersQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/chapters', params] as const
}

export function getApiV1VideosIdChaptersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdChaptersQueryKey>
  >({
    queryKey: getApiV1VideosIdChaptersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .chapters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdChapters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdChaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdChaptersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdChapters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdChaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdChaptersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1VideosIdChaptersMutationKey() {
  return ['api', '/api/v1/videos/{id}/chapters', 'PUT'] as const
}

export function getPutApiV1VideosIdChaptersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosIdChaptersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).chapters.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosIdChapters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['chapters']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['chapters']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideosIdChaptersMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1VideosIdEmbedPrivacyQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
) {
  return ['api', '/api/v1/videos/{id}/embed-privacy', params] as const
}

export function getApiV1VideosIdEmbedPrivacyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdEmbedPrivacyQueryKey>
  >({
    queryKey: getApiV1VideosIdEmbedPrivacyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        ['embed-privacy'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdEmbedPrivacy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdEmbedPrivacyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdEmbedPrivacyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdEmbedPrivacy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdEmbedPrivacyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdEmbedPrivacyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1VideosIdEmbedPrivacyMutationKey() {
  return ['api', '/api/v1/videos/{id}/embed-privacy', 'PUT'] as const
}

export function getPutApiV1VideosIdEmbedPrivacyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosIdEmbedPrivacyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params)['embed-privacy'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosIdEmbedPrivacy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['embed-privacy']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideosIdEmbedPrivacyMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1VideosIdEmbedPrivacyAllowedQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/embed-privacy/allowed', params, keyArgs] as const
}

export function getApiV1VideosIdEmbedPrivacyAllowedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdEmbedPrivacyAllowedQueryKey>
  >({
    queryKey: getApiV1VideosIdEmbedPrivacyAllowedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        ['embed-privacy'].allowed.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdEmbedPrivacyAllowed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdEmbedPrivacyAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1VideosIdEmbedPrivacyAllowedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdEmbedPrivacyAllowed<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdEmbedPrivacyAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.videos>['embed-privacy']['allowed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdEmbedPrivacyAllowedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdPasswordsQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/passwords', params, keyArgs] as const
}

export function getApiV1VideosIdPasswordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdPasswordsQueryKey>
  >({
    queryKey: getApiV1VideosIdPasswordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .passwords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdPasswords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdPasswordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdPasswordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdPasswords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdPasswordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdPasswordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1VideosIdPasswordsMutationKey() {
  return ['api', '/api/v1/videos/{id}/passwords', 'PUT'] as const
}

export function getPutApiV1VideosIdPasswordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosIdPasswordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).passwords.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosIdPasswords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideosIdPasswordsMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1VideosIdPasswordsMutationKey() {
  return ['api', '/api/v1/videos/{id}/passwords', 'POST'] as const
}

export function getPostApiV1VideosIdPasswordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdPasswordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).passwords.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdPasswords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosIdPasswordsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1VideosIdPasswordsPasswordIdMutationKey() {
  return ['api', '/api/v1/videos/{id}/passwords/{passwordId}', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdPasswordsPasswordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdPasswordsPasswordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .passwords(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosIdPasswordsPasswordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['passwords']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['passwords']>['delete']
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
  const mutationDefaults = getDeleteApiV1VideosIdPasswordsPasswordIdMutationOptions<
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

export function getApiV1VideoChannelsQueryKey(
  options?: Parameters<(typeof client.api.v1)['video-channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels', keyArgs] as const
}

export function getApiV1VideoChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['video-channels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsQueryKey>
  >({
    queryKey: getApiV1VideoChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['video-channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideoChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['video-channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideoChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1VideoChannelsMutationKey() {
  return ['api', '/api/v1/video-channels', 'POST'] as const
}

export function getPostApiV1VideoChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-channels']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['video-channels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-channels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-channels']['post']>[0]
          options?: Parameters<(typeof client.api.v1)['video-channels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1VideoChannelsChannelHandleQueryKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
) {
  return ['api', '/api/v1/video-channels/{channelHandle}', params] as const
}

export function getApiV1VideoChannelsChannelHandleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsChannelHandleQueryKey>
  >({
    queryKey: getApiV1VideoChannelsChannelHandleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannelsChannelHandle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoChannelsChannelHandleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannelsChannelHandle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoChannelsChannelHandleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1VideoChannelsChannelHandleMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}', 'PUT'] as const
}

export function getPutApiV1VideoChannelsChannelHandleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideoChannelsChannelHandleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideoChannelsChannelHandleMutationOptions<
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

export function getDeleteApiV1VideoChannelsChannelHandleMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}', 'DELETE'] as const
}

export function getDeleteApiV1VideoChannelsChannelHandleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideoChannelsChannelHandleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideoChannelsChannelHandleMutationOptions<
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

export function getApiV1VideoChannelsChannelHandleVideosQueryKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/videos', params, keyArgs] as const
}

export function getApiV1VideoChannelsChannelHandleVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsChannelHandleVideosQueryKey>
  >({
    queryKey: getApiV1VideoChannelsChannelHandleVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'](params).videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannelsChannelHandleVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoChannelsChannelHandleVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannelsChannelHandleVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoChannelsChannelHandleVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideoChannelsChannelHandleActivitiesQueryKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/activities', params, keyArgs] as const
}

export function getApiV1VideoChannelsChannelHandleActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsChannelHandleActivitiesQueryKey>
  >({
    queryKey: getApiV1VideoChannelsChannelHandleActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'](params).activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannelsChannelHandleActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoChannelsChannelHandleActivitiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannelsChannelHandleActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['activities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoChannelsChannelHandleActivitiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideoChannelsChannelHandleVideoPlaylistsQueryKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/video-playlists', params, keyArgs] as const
}

export function getApiV1VideoChannelsChannelHandleVideoPlaylistsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsChannelHandleVideoPlaylistsQueryKey>
  >({
    queryKey: getApiV1VideoChannelsChannelHandleVideoPlaylistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'](params)['video-playlists'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannelsChannelHandleVideoPlaylists<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleVideoPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoChannelsChannelHandleVideoPlaylistsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannelsChannelHandleVideoPlaylists<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleVideoPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoChannelsChannelHandleVideoPlaylistsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideoChannelsChannelHandleVideoPlaylistsReorderMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/video-playlists/reorder', 'POST'] as const
}

export function getPostApiV1VideoChannelsChannelHandleVideoPlaylistsReorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['video-playlists']['reorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsChannelHandleVideoPlaylistsReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params)[
        'video-playlists'
      ].reorder.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiV1VideoChannelsChannelHandleVideoPlaylistsReorderMutationOptions<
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

export function getApiV1VideoChannelsChannelHandleFollowersQueryKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-channels/{channelHandle}/followers', params, keyArgs] as const
}

export function getApiV1VideoChannelsChannelHandleFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsChannelHandleFollowersQueryKey>
  >({
    queryKey: getApiV1VideoChannelsChannelHandleFollowersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'](params).followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannelsChannelHandleFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoChannelsChannelHandleFollowersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannelsChannelHandleFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['followers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoChannelsChannelHandleFollowersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideoChannelsChannelHandleAvatarPickMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/avatar/pick', 'POST'] as const
}

export function getPostApiV1VideoChannelsChannelHandleAvatarPickMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsChannelHandleAvatarPickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params).avatar.pick.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoChannelsChannelHandleAvatarPick<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['pick']['post']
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
  const mutationDefaults = getPostApiV1VideoChannelsChannelHandleAvatarPickMutationOptions<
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

export function getDeleteApiV1VideoChannelsChannelHandleAvatarMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/avatar', 'DELETE'] as const
}

export function getDeleteApiV1VideoChannelsChannelHandleAvatarMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideoChannelsChannelHandleAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params).avatar.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideoChannelsChannelHandleAvatar<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['avatar']['delete']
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
  const mutationDefaults = getDeleteApiV1VideoChannelsChannelHandleAvatarMutationOptions<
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

export function getPostApiV1VideoChannelsChannelHandleBannerPickMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/banner/pick', 'POST'] as const
}

export function getPostApiV1VideoChannelsChannelHandleBannerPickMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsChannelHandleBannerPickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params).banner.pick.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoChannelsChannelHandleBannerPick<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['banner']['pick']['post']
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
  const mutationDefaults = getPostApiV1VideoChannelsChannelHandleBannerPickMutationOptions<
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

export function getDeleteApiV1VideoChannelsChannelHandleBannerMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/banner', 'DELETE'] as const
}

export function getDeleteApiV1VideoChannelsChannelHandleBannerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideoChannelsChannelHandleBannerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params).banner.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideoChannelsChannelHandleBanner<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['banner']['delete']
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
  const mutationDefaults = getDeleteApiV1VideoChannelsChannelHandleBannerMutationOptions<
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

export function getPostApiV1VideoChannelsChannelHandleImportVideosMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/import-videos', 'POST'] as const
}

export function getPostApiV1VideoChannelsChannelHandleImportVideosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsChannelHandleImportVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params)['import-videos'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoChannelsChannelHandleImportVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['import-videos']['post']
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
  const mutationDefaults = getPostApiV1VideoChannelsChannelHandleImportVideosMutationOptions<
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

export function getPostApiV1VideoChannelSyncsMutationKey() {
  return ['api', '/api/v1/video-channel-syncs', 'POST'] as const
}

export function getPostApiV1VideoChannelSyncsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channel-syncs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-channel-syncs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelSyncsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channel-syncs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoChannelSyncs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-channel-syncs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-channel-syncs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[0]
          options?: Parameters<(typeof client.api.v1)['video-channel-syncs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoChannelSyncsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1VideoChannelSyncsChannelSyncIdMutationKey() {
  return ['api', '/api/v1/video-channel-syncs/{channelSyncId}', 'DELETE'] as const
}

export function getDeleteApiV1VideoChannelSyncsChannelSyncIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channel-syncs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideoChannelSyncsChannelSyncIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channel-syncs'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideoChannelSyncsChannelSyncId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channel-syncs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channel-syncs']>['delete']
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
  const mutationDefaults = getDeleteApiV1VideoChannelSyncsChannelSyncIdMutationOptions<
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

export function getPostApiV1VideoChannelSyncsChannelSyncIdSyncMutationKey() {
  return ['api', '/api/v1/video-channel-syncs/{channelSyncId}/sync', 'POST'] as const
}

export function getPostApiV1VideoChannelSyncsChannelSyncIdSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channel-syncs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelSyncsChannelSyncIdSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channel-syncs'](params).sync.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoChannelSyncsChannelSyncIdSync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channel-syncs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channel-syncs']>['sync']['post']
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
  const mutationDefaults = getPostApiV1VideoChannelSyncsChannelSyncIdSyncMutationOptions<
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

export function getApiV1PlayerSettingsVideosIdQueryKey(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/player-settings/videos/{id}', params, keyArgs] as const
}

export function getApiV1PlayerSettingsVideosIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PlayerSettingsVideosIdQueryKey>
  >({
    queryKey: getApiV1PlayerSettingsVideosIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['player-settings']
        .videos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PlayerSettingsVideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PlayerSettingsVideosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PlayerSettingsVideosIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PlayerSettingsVideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PlayerSettingsVideosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PlayerSettingsVideosIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1PlayerSettingsVideosIdMutationKey() {
  return ['api', '/api/v1/player-settings/videos/{id}', 'PUT'] as const
}

export function getPutApiV1PlayerSettingsVideosIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PlayerSettingsVideosIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['player-settings']
        .videos(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PlayerSettingsVideosId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['videos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['player-settings']['videos']>['put']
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
  const mutationDefaults = getPutApiV1PlayerSettingsVideosIdMutationOptions<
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

export function getApiV1PlayerSettingsVideoChannelsChannelHandleQueryKey(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/player-settings/video-channels/{channelHandle}', params, keyArgs] as const
}

export function getApiV1PlayerSettingsVideoChannelsChannelHandleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PlayerSettingsVideoChannelsChannelHandleQueryKey>
  >({
    queryKey: getApiV1PlayerSettingsVideoChannelsChannelHandleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['player-settings']
        ['video-channels'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PlayerSettingsVideoChannelsChannelHandle<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PlayerSettingsVideoChannelsChannelHandleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PlayerSettingsVideoChannelsChannelHandleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PlayerSettingsVideoChannelsChannelHandle<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PlayerSettingsVideoChannelsChannelHandleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PlayerSettingsVideoChannelsChannelHandleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1PlayerSettingsVideoChannelsChannelHandleMutationKey() {
  return ['api', '/api/v1/player-settings/video-channels/{channelHandle}', 'PUT'] as const
}

export function getPutApiV1PlayerSettingsVideoChannelsChannelHandleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PlayerSettingsVideoChannelsChannelHandleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['player-settings']
        ['video-channels'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PlayerSettingsVideoChannelsChannelHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['player-settings']['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['player-settings']['video-channels']>['put']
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
  const mutationDefaults = getPutApiV1PlayerSettingsVideoChannelsChannelHandleMutationOptions<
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

export function getApiV1VideoPlaylistsPrivaciesQueryKey() {
  return ['api', '/api/v1/video-playlists/privacies'] as const
}

export function getApiV1VideoPlaylistsPrivaciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['video-playlists']['privacies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoPlaylistsPrivaciesQueryKey>
  >({
    queryKey: getApiV1VideoPlaylistsPrivaciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-playlists'].privacies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoPlaylistsPrivacies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoPlaylistsPrivaciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['video-playlists']['privacies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoPlaylistsPrivaciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoPlaylistsPrivacies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['privacies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoPlaylistsPrivaciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['video-playlists']['privacies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoPlaylistsPrivaciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideoPlaylistsQueryKey(
  options?: Parameters<(typeof client.api.v1)['video-playlists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-playlists', keyArgs] as const
}

export function getApiV1VideoPlaylistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['video-playlists']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoPlaylistsQueryKey>
  >({
    queryKey: getApiV1VideoPlaylistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-playlists'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoPlaylists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['video-playlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideoPlaylistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideoPlaylists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['video-playlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideoPlaylistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1VideoPlaylistsMutationKey() {
  return ['api', '/api/v1/video-playlists', 'POST'] as const
}

export function getPostApiV1VideoPlaylistsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-playlists']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['video-playlists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoPlaylistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-playlists'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoPlaylists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-playlists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-playlists']['post']>[0]
          options?: Parameters<(typeof client.api.v1)['video-playlists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoPlaylistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1VideoPlaylistsPlaylistIdQueryKey(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
) {
  return ['api', '/api/v1/video-playlists/{playlistId}', params] as const
}

export function getApiV1VideoPlaylistsPlaylistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoPlaylistsPlaylistIdQueryKey>
  >({
    queryKey: getApiV1VideoPlaylistsPlaylistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-playlists'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoPlaylistsPlaylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoPlaylistsPlaylistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoPlaylistsPlaylistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoPlaylistsPlaylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoPlaylistsPlaylistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoPlaylistsPlaylistIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1VideoPlaylistsPlaylistIdMutationKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}', 'PUT'] as const
}

export function getPutApiV1VideoPlaylistsPlaylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-playlists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideoPlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-playlists'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideoPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideoPlaylistsPlaylistIdMutationOptions<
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

export function getDeleteApiV1VideoPlaylistsPlaylistIdMutationKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}', 'DELETE'] as const
}

export function getDeleteApiV1VideoPlaylistsPlaylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-playlists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideoPlaylistsPlaylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-playlists'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideoPlaylistsPlaylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideoPlaylistsPlaylistIdMutationOptions<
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

export function getApiV1VideoPlaylistsPlaylistIdVideosQueryKey(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-playlists/{playlistId}/videos', params, keyArgs] as const
}

export function getApiV1VideoPlaylistsPlaylistIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoPlaylistsPlaylistIdVideosQueryKey>
  >({
    queryKey: getApiV1VideoPlaylistsPlaylistIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-playlists'](params).videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoPlaylistsPlaylistIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoPlaylistsPlaylistIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoPlaylistsPlaylistIdVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoPlaylistsPlaylistIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoPlaylistsPlaylistIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoPlaylistsPlaylistIdVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideoPlaylistsPlaylistIdVideosMutationKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}/videos', 'POST'] as const
}

export function getPostApiV1VideoPlaylistsPlaylistIdVideosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-playlists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoPlaylistsPlaylistIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-playlists'](params).videos.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoPlaylistsPlaylistIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['post']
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
  const mutationDefaults = getPostApiV1VideoPlaylistsPlaylistIdVideosMutationOptions<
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

export function getPostApiV1VideoPlaylistsPlaylistIdVideosReorderMutationKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}/videos/reorder', 'POST'] as const
}

export function getPostApiV1VideoPlaylistsPlaylistIdVideosReorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-playlists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoPlaylistsPlaylistIdVideosReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-playlists'](params).videos.reorder.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoPlaylistsPlaylistIdVideosReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-playlists']>['videos']['reorder']['post']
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
  const mutationDefaults = getPostApiV1VideoPlaylistsPlaylistIdVideosReorderMutationOptions<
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

export function getPutApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdMutationKey() {
  return ['api', '/api/v1/video-playlists/{playlistId}/videos/{playlistElementId}', 'PUT'] as const
}

export function getPutApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-playlists'](params)
        .videos(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['put']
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
  const mutationDefaults =
    getPutApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdMutationOptions<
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

export function getDeleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdMutationKey() {
  return [
    'api',
    '/api/v1/video-playlists/{playlistId}/videos/{playlistElementId}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-playlists'](params)
        .videos(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-playlists']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.api.v1)['video-playlists']>['videos']>['delete']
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
  const mutationDefaults =
    getDeleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdMutationOptions<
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

export function getApiV1UsersMeVideoPlaylistsVideosExistQueryKey(
  options: Parameters<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/video-playlists/videos-exist', keyArgs] as const
}

export function getApiV1UsersMeVideoPlaylistsVideosExistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeVideoPlaylistsVideosExistQueryKey>
  >({
    queryKey: getApiV1UsersMeVideoPlaylistsVideosExistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me['video-playlists']['videos-exist'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeVideoPlaylistsVideosExist<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideoPlaylistsVideosExistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1UsersMeVideoPlaylistsVideosExistQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeVideoPlaylistsVideosExist<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeVideoPlaylistsVideosExistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.v1.users.me)['video-playlists']['videos-exist']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1UsersMeVideoPlaylistsVideosExistQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsNameVideoPlaylistsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/video-playlists', params, keyArgs] as const
}

export function getApiV1AccountsNameVideoPlaylistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsNameVideoPlaylistsQueryKey>
  >({
    queryKey: getApiV1AccountsNameVideoPlaylistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        ['video-playlists'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsNameVideoPlaylists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameVideoPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsNameVideoPlaylistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsNameVideoPlaylists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameVideoPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-playlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsNameVideoPlaylistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsNameVideoChannelsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/video-channels', params, keyArgs] as const
}

export function getApiV1AccountsNameVideoChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsNameVideoChannelsQueryKey>
  >({
    queryKey: getApiV1AccountsNameVideoChannelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        ['video-channels'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsNameVideoChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameVideoChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsNameVideoChannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsNameVideoChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameVideoChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsNameVideoChannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsNameVideoChannelSyncsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/video-channel-syncs', params, keyArgs] as const
}

export function getApiV1AccountsNameVideoChannelSyncsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsNameVideoChannelSyncsQueryKey>
  >({
    queryKey: getApiV1AccountsNameVideoChannelSyncsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        ['video-channel-syncs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsNameVideoChannelSyncs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameVideoChannelSyncsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsNameVideoChannelSyncsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsNameVideoChannelSyncs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameVideoChannelSyncsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['video-channel-syncs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsNameVideoChannelSyncsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsNameRatingsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{name}/ratings', params, keyArgs] as const
}

export function getApiV1AccountsNameRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsNameRatingsQueryKey>
  >({
    queryKey: getApiV1AccountsNameRatingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsNameRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsNameRatingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsNameRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsNameRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsNameRatingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdCommentThreadsQueryKey(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/{id}/comment-threads', params, keyArgs] as const
}

export function getApiV1VideosIdCommentThreadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdCommentThreadsQueryKey>
  >({
    queryKey: getApiV1VideosIdCommentThreadsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        ['comment-threads'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdCommentThreads<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdCommentThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdCommentThreadsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdCommentThreads<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdCommentThreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdCommentThreadsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideosIdCommentThreadsMutationKey() {
  return ['api', '/api/v1/videos/{id}/comment-threads', 'POST'] as const
}

export function getPostApiV1VideosIdCommentThreadsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdCommentThreadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        ['comment-threads'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdCommentThreads<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.videos>['comment-threads']['post']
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
  const mutationDefaults = getPostApiV1VideosIdCommentThreadsMutationOptions<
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

export function getApiV1VideosIdCommentThreadsThreadIdQueryKey(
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

export function getApiV1VideosIdCommentThreadsThreadIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comment-threads']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdCommentThreadsThreadIdQueryKey>
  >({
    queryKey: getApiV1VideosIdCommentThreadsThreadIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        ['comment-threads'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdCommentThreadsThreadId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdCommentThreadsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdCommentThreadsThreadIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdCommentThreadsThreadId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdCommentThreadsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comment-threads']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdCommentThreadsThreadIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosIdCommentsCommentIdRepliesQueryKey(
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

export function getApiV1VideosIdCommentsCommentIdRepliesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosIdCommentsCommentIdRepliesQueryKey>
  >({
    queryKey: getApiV1VideosIdCommentsCommentIdRepliesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .comments(params2)
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosIdCommentsCommentIdReplies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdCommentsCommentIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideosIdCommentsCommentIdRepliesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideosIdCommentsCommentIdReplies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosIdCommentsCommentIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideosIdCommentsCommentIdRepliesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideosCommentsQueryKey(
  options?: Parameters<typeof client.api.v1.videos.comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/videos/comments', keyArgs] as const
}

export function getApiV1VideosCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.videos.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideosCommentsQueryKey>
  >({
    queryKey: getApiV1VideosCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.videos.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideosComments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1VideosCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideosComments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.videos.comments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideosCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.videos.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1VideosCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1VideosIdCommentsCommentIdMutationKey() {
  return ['api', '/api/v1/videos/{id}/comments/{commentId}', 'POST'] as const
}

export function getPostApiV1VideosIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .comments(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['post']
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
  const mutationDefaults = getPostApiV1VideosIdCommentsCommentIdMutationOptions<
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

export function getDeleteApiV1VideosIdCommentsCommentIdMutationKey() {
  return ['api', '/api/v1/videos/{id}/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .comments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['delete']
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
  const mutationDefaults = getDeleteApiV1VideosIdCommentsCommentIdMutationOptions<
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

export function getPostApiV1VideosIdCommentsCommentIdApproveMutationKey() {
  return ['api', '/api/v1/videos/{id}/comments/{commentId}/approve', 'POST'] as const
}

export function getPostApiV1VideosIdCommentsCommentIdApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdCommentsCommentIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .videos(params)
        .comments(params2)
        .approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdCommentsCommentIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.videos>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.videos>['comments']>['approve']['post']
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
  const mutationDefaults = getPostApiV1VideosIdCommentsCommentIdApproveMutationOptions<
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

export function getPutApiV1VideosIdRateMutationKey() {
  return ['api', '/api/v1/videos/{id}/rate', 'PUT'] as const
}

export function getPutApiV1VideosIdRateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['rate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['rate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VideosIdRateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).rate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VideosIdRate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['rate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['rate']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['rate']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1VideosIdRateMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1VideosIdHlsMutationKey() {
  return ['api', '/api/v1/videos/{id}/hls', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdHlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['hls']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['hls']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdHlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).hls.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosIdHls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['hls']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['hls']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['hls']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideosIdHlsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1VideosIdWebVideosMutationKey() {
  return ['api', '/api/v1/videos/{id}/web-videos', 'DELETE'] as const
}

export function getDeleteApiV1VideosIdWebVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideosIdWebVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params)['web-videos'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VideosIdWebVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['web-videos']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1VideosIdWebVideosMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1VideosIdTranscodingMutationKey() {
  return ['api', '/api/v1/videos/{id}/transcoding', 'POST'] as const
}

export function getPostApiV1VideosIdTranscodingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideosIdTranscodingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.videos(params).transcoding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideosIdTranscoding<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.videos>['transcoding']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideosIdTranscodingMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1SearchVideosQueryKey(
  options: Parameters<typeof client.api.v1.search.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search/videos', keyArgs] as const
}

export function getApiV1SearchVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.search.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.search.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SearchVideosQueryKey>
  >({
    queryKey: getApiV1SearchVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.search.videos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SearchVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.search.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.search.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SearchVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.search.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SearchVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SearchVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.search.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.search.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SearchVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.search.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SearchVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SearchVideoChannelsQueryKey(
  options: Parameters<(typeof client.api.v1.search)['video-channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search/video-channels', keyArgs] as const
}

export function getApiV1SearchVideoChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.search)['video-channels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SearchVideoChannelsQueryKey>
  >({
    queryKey: getApiV1SearchVideoChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.search['video-channels'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SearchVideoChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SearchVideoChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.search)['video-channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SearchVideoChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SearchVideoChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.search)['video-channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SearchVideoChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.search)['video-channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SearchVideoChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SearchVideoPlaylistsQueryKey(
  options: Parameters<(typeof client.api.v1.search)['video-playlists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search/video-playlists', keyArgs] as const
}

export function getApiV1SearchVideoPlaylistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.search)['video-playlists']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SearchVideoPlaylistsQueryKey>
  >({
    queryKey: getApiV1SearchVideoPlaylistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.search['video-playlists'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SearchVideoPlaylists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SearchVideoPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.search)['video-playlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SearchVideoPlaylistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SearchVideoPlaylists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.search)['video-playlists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SearchVideoPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.search)['video-playlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SearchVideoPlaylistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BlocklistStatusQueryKey(
  options?: Parameters<typeof client.api.v1.blocklist.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/blocklist/status', keyArgs] as const
}

export function getApiV1BlocklistStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.blocklist.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BlocklistStatusQueryKey>
  >({
    queryKey: getApiV1BlocklistStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.blocklist.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BlocklistStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BlocklistStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.blocklist.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BlocklistStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BlocklistStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.blocklist.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BlocklistStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.blocklist.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BlocklistStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1UsersMeBlocklistAccountsQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/blocklist/accounts', keyArgs] as const
}

export function getApiV1UsersMeBlocklistAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeBlocklistAccountsQueryKey>
  >({
    queryKey: getApiV1UsersMeBlocklistAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.blocklist.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeBlocklistAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeBlocklistAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1UsersMeBlocklistAccountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeBlocklistAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeBlocklistAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1UsersMeBlocklistAccountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1UsersMeBlocklistAccountsMutationKey() {
  return ['api', '/api/v1/users/me/blocklist/accounts', 'POST'] as const
}

export function getPostApiV1UsersMeBlocklistAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMeBlocklistAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.blocklist.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersMeBlocklistAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[0]
          options?: Parameters<typeof client.api.v1.users.me.blocklist.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersMeBlocklistAccountsMutationOptions<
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

export function getDeleteApiV1UsersMeBlocklistAccountsAccountNameMutationKey() {
  return ['api', '/api/v1/users/me/blocklist/accounts/{accountName}', 'DELETE'] as const
}

export function getDeleteApiV1UsersMeBlocklistAccountsAccountNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users.me.blocklist.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersMeBlocklistAccountsAccountNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.blocklist
        .accounts(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersMeBlocklistAccountsAccountName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users.me.blocklist.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users.me.blocklist.accounts>['delete']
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
  const mutationDefaults = getDeleteApiV1UsersMeBlocklistAccountsAccountNameMutationOptions<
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

export function getApiV1UsersMeBlocklistServersQueryKey(
  options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/me/blocklist/servers', keyArgs] as const
}

export function getApiV1UsersMeBlocklistServersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeBlocklistServersQueryKey>
  >({
    queryKey: getApiV1UsersMeBlocklistServersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.blocklist.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMeBlocklistServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeBlocklistServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1UsersMeBlocklistServersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMeBlocklistServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeBlocklistServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1UsersMeBlocklistServersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1UsersMeBlocklistServersMutationKey() {
  return ['api', '/api/v1/users/me/blocklist/servers', 'POST'] as const
}

export function getPostApiV1UsersMeBlocklistServersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[0]
      options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMeBlocklistServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.blocklist.servers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersMeBlocklistServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.users.me.blocklist.servers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[0]
          options?: Parameters<typeof client.api.v1.users.me.blocklist.servers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersMeBlocklistServersMutationOptions<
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

export function getDeleteApiV1UsersMeBlocklistServersHostMutationKey() {
  return ['api', '/api/v1/users/me/blocklist/servers/{host}', 'DELETE'] as const
}

export function getDeleteApiV1UsersMeBlocklistServersHostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users.me.blocklist.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersMeBlocklistServersHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.me.blocklist
        .servers(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersMeBlocklistServersHost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.users.me.blocklist.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.users.me.blocklist.servers>['delete']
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
  const mutationDefaults = getDeleteApiV1UsersMeBlocklistServersHostMutationOptions<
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

export function getApiV1ServerBlocklistAccountsQueryKey(
  options?: Parameters<typeof client.api.v1.server.blocklist.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/blocklist/accounts', keyArgs] as const
}

export function getApiV1ServerBlocklistAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.server.blocklist.accounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerBlocklistAccountsQueryKey>
  >({
    queryKey: getApiV1ServerBlocklistAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.blocklist.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerBlocklistAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerBlocklistAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.blocklist.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ServerBlocklistAccountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ServerBlocklistAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerBlocklistAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.blocklist.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ServerBlocklistAccountsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ServerBlocklistAccountsMutationKey() {
  return ['api', '/api/v1/server/blocklist/accounts', 'POST'] as const
}

export function getPostApiV1ServerBlocklistAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[0]
      options?: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerBlocklistAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.blocklist.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerBlocklistAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[0]
          options?: Parameters<typeof client.api.v1.server.blocklist.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ServerBlocklistAccountsMutationOptions<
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

export function getDeleteApiV1ServerBlocklistAccountsAccountNameMutationKey() {
  return ['api', '/api/v1/server/blocklist/accounts/{accountName}', 'DELETE'] as const
}

export function getDeleteApiV1ServerBlocklistAccountsAccountNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.blocklist.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ServerBlocklistAccountsAccountNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.blocklist
        .accounts(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ServerBlocklistAccountsAccountName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.blocklist.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.server.blocklist.accounts>['delete']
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
  const mutationDefaults = getDeleteApiV1ServerBlocklistAccountsAccountNameMutationOptions<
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

export function getApiV1ServerBlocklistServersQueryKey(
  options?: Parameters<typeof client.api.v1.server.blocklist.servers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/blocklist/servers', keyArgs] as const
}

export function getApiV1ServerBlocklistServersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.server.blocklist.servers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerBlocklistServersQueryKey>
  >({
    queryKey: getApiV1ServerBlocklistServersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.blocklist.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerBlocklistServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerBlocklistServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.blocklist.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ServerBlocklistServersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ServerBlocklistServers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerBlocklistServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.blocklist.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ServerBlocklistServersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ServerBlocklistServersMutationKey() {
  return ['api', '/api/v1/server/blocklist/servers', 'POST'] as const
}

export function getPostApiV1ServerBlocklistServersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.server.blocklist.servers.post>[0]
      options?: Parameters<typeof client.api.v1.server.blocklist.servers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerBlocklistServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.blocklist.servers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerBlocklistServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.servers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.server.blocklist.servers.post>[0]
          options?: Parameters<typeof client.api.v1.server.blocklist.servers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ServerBlocklistServersMutationOptions<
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

export function getDeleteApiV1ServerBlocklistServersHostMutationKey() {
  return ['api', '/api/v1/server/blocklist/servers/{host}', 'DELETE'] as const
}

export function getDeleteApiV1ServerBlocklistServersHostMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.blocklist.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ServerBlocklistServersHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.blocklist
        .servers(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ServerBlocklistServersHost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.blocklist.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.server.blocklist.servers>['delete']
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
  const mutationDefaults = getDeleteApiV1ServerBlocklistServersHostMutationOptions<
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

export function getApiV1ServerBlocklistSubscriptionsQueryKey(
  options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/blocklist/subscriptions', keyArgs] as const
}

export function getApiV1ServerBlocklistSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerBlocklistSubscriptionsQueryKey>
  >({
    queryKey: getApiV1ServerBlocklistSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.blocklist.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerBlocklistSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerBlocklistSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ServerBlocklistSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ServerBlocklistSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerBlocklistSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ServerBlocklistSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ServerBlocklistSubscriptionsMutationKey() {
  return ['api', '/api/v1/server/blocklist/subscriptions', 'POST'] as const
}

export function getPostApiV1ServerBlocklistSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerBlocklistSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.blocklist.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerBlocklistSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.blocklist.subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[0]
          options?: Parameters<typeof client.api.v1.server.blocklist.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ServerBlocklistSubscriptionsMutationOptions<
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

export function getDeleteApiV1ServerBlocklistSubscriptionsIdMutationKey() {
  return ['api', '/api/v1/server/blocklist/subscriptions/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ServerBlocklistSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.blocklist.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ServerBlocklistSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.blocklist
        .subscriptions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ServerBlocklistSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.blocklist.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.server.blocklist.subscriptions>['delete']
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
  const mutationDefaults = getDeleteApiV1ServerBlocklistSubscriptionsIdMutationOptions<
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

export function getApiV1ServerBlocklistPublicLogQueryKey(
  options: Parameters<(typeof client.api.v1.server.blocklist)['public-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/blocklist/public-log', keyArgs] as const
}

export function getApiV1ServerBlocklistPublicLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.server.blocklist)['public-log']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerBlocklistPublicLogQueryKey>
  >({
    queryKey: getApiV1ServerBlocklistPublicLogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.blocklist['public-log'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerBlocklistPublicLog<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerBlocklistPublicLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.server.blocklist)['public-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ServerBlocklistPublicLogQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ServerBlocklistPublicLog<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.server.blocklist)['public-log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerBlocklistPublicLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.server.blocklist)['public-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ServerBlocklistPublicLogQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1ServerRedundancyHostMutationKey() {
  return ['api', '/api/v1/server/redundancy/{host}', 'PUT'] as const
}

export function getPutApiV1ServerRedundancyHostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.redundancy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ServerRedundancyHostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.redundancy(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ServerRedundancyHost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.redundancy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.server.redundancy>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1ServerRedundancyHostMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1ServerRedundancyVideosQueryKey(
  options: Parameters<typeof client.api.v1.server.redundancy.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/redundancy/videos', keyArgs] as const
}

export function getApiV1ServerRedundancyVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.server.redundancy.videos.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerRedundancyVideosQueryKey>
  >({
    queryKey: getApiV1ServerRedundancyVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.redundancy.videos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerRedundancyVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerRedundancyVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.server.redundancy.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ServerRedundancyVideosQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ServerRedundancyVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerRedundancyVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.server.redundancy.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ServerRedundancyVideosQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ServerRedundancyVideosMutationKey() {
  return ['api', '/api/v1/server/redundancy/videos', 'POST'] as const
}

export function getPostApiV1ServerRedundancyVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.server.redundancy.videos.post>[0]
      options?: Parameters<typeof client.api.v1.server.redundancy.videos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerRedundancyVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.redundancy.videos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerRedundancyVideos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.redundancy.videos.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.server.redundancy.videos.post>[0]
          options?: Parameters<typeof client.api.v1.server.redundancy.videos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ServerRedundancyVideosMutationOptions<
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

export function getDeleteApiV1ServerRedundancyVideosRedundancyIdMutationKey() {
  return ['api', '/api/v1/server/redundancy/videos/{redundancyId}', 'DELETE'] as const
}

export function getDeleteApiV1ServerRedundancyVideosRedundancyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.server.redundancy.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ServerRedundancyVideosRedundancyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.redundancy
        .videos(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ServerRedundancyVideosRedundancyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.server.redundancy.videos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.server.redundancy.videos>['delete']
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
  const mutationDefaults = getDeleteApiV1ServerRedundancyVideosRedundancyIdMutationOptions<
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

export function getApiV1ServerStatsQueryKey() {
  return ['api', '/api/v1/server/stats'] as const
}

export function getApiV1ServerStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.server.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerStatsQueryKey>
  >({
    queryKey: getApiV1ServerStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ServerStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ServerStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ServerStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ServerContactMutationKey() {
  return ['api', '/api/v1/server/contact', 'POST'] as const
}

export function getPostApiV1ServerContactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.contact.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.server.contact.post>[0]
      options?: Parameters<typeof client.api.v1.server.contact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.contact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerContact<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.contact.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.server.contact.post>[0]
          options?: Parameters<typeof client.api.v1.server.contact.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ServerContactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ServerDebugQueryKey() {
  return ['api', '/api/v1/server/debug'] as const
}

export function getApiV1ServerDebugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.debug.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.server.debug.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerDebugQueryKey>
  >({
    queryKey: getApiV1ServerDebugQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.debug.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerDebug<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.debug.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.debug.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerDebugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.debug.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ServerDebugQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ServerDebug<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.debug.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.debug.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.debug.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerDebugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.debug.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ServerDebugQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ServerDebugRunCommandMutationKey() {
  return ['api', '/api/v1/server/debug/run-command', 'POST'] as const
}

export function getPostApiV1ServerDebugRunCommandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server.debug)['run-command']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.server.debug)['run-command']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[0]
      options?: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerDebugRunCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.debug['run-command'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerDebugRunCommand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server.debug)['run-command']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.server.debug)['run-command']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[0]
          options?: Parameters<(typeof client.api.v1.server.debug)['run-command']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ServerDebugRunCommandMutationOptions<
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

export function getPostApiV1ServerLogsClientMutationKey() {
  return ['api', '/api/v1/server/logs/client', 'POST'] as const
}

export function getPostApiV1ServerLogsClientMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.logs.client.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.server.logs.client.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.server.logs.client.post>[0]
      options?: Parameters<typeof client.api.v1.server.logs.client.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ServerLogsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.server.logs.client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ServerLogsClient<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.server.logs.client.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.server.logs.client.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.server.logs.client.post>[0]
          options?: Parameters<typeof client.api.v1.server.logs.client.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ServerLogsClientMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ServerLogsQueryKey() {
  return ['api', '/api/v1/server/logs'] as const
}

export function getApiV1ServerLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.server.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerLogsQueryKey>
  >({
    queryKey: getApiV1ServerLogsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ServerLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ServerLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.server.logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.server.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.server.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ServerLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ServerAuditLogsQueryKey(
  options?: Parameters<(typeof client.api.v1.server)['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/server/audit-logs', keyArgs] as const
}

export function getApiV1ServerAuditLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.server)['audit-logs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServerAuditLogsQueryKey>
  >({
    queryKey: getApiV1ServerAuditLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.server['audit-logs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServerAuditLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.server)['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ServerAuditLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ServerAuditLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.server)['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServerAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.server)['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ServerAuditLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1PluginsQueryKey(options?: Parameters<typeof client.api.v1.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plugins', keyArgs] as const
}

export function getApiV1PluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PluginsQueryKey>
  >({
    queryKey: getApiV1PluginsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Plugins<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Plugins<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1PluginsAvailableQueryKey(
  options?: Parameters<typeof client.api.v1.plugins.available.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plugins/available', keyArgs] as const
}

export function getApiV1PluginsAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.plugins.available.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PluginsAvailableQueryKey>
  >({
    queryKey: getApiV1PluginsAvailableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.plugins.available.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PluginsAvailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.plugins.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PluginsAvailableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PluginsAvailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.plugins.available.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.plugins.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PluginsAvailableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1PluginsInstallMutationKey() {
  return ['api', '/api/v1/plugins/install', 'POST'] as const
}

export function getPostApiV1PluginsInstallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.install.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.plugins.install.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.plugins.install.post>[0]
      options?: Parameters<typeof client.api.v1.plugins.install.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PluginsInstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plugins.install.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PluginsInstall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.install.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.plugins.install.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.plugins.install.post>[0]
          options?: Parameters<typeof client.api.v1.plugins.install.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PluginsInstallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PluginsUpdateMutationKey() {
  return ['api', '/api/v1/plugins/update', 'POST'] as const
}

export function getPostApiV1PluginsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.plugins.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.plugins.update.post>[0]
      options?: Parameters<typeof client.api.v1.plugins.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PluginsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plugins.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PluginsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.plugins.update.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.plugins.update.post>[0]
          options?: Parameters<typeof client.api.v1.plugins.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PluginsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PluginsUninstallMutationKey() {
  return ['api', '/api/v1/plugins/uninstall', 'POST'] as const
}

export function getPostApiV1PluginsUninstallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.uninstall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.plugins.uninstall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.plugins.uninstall.post>[0]
      options?: Parameters<typeof client.api.v1.plugins.uninstall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PluginsUninstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plugins.uninstall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PluginsUninstall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plugins.uninstall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.plugins.uninstall.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.plugins.uninstall.post>[0]
          options?: Parameters<typeof client.api.v1.plugins.uninstall.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PluginsUninstallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PluginsNpmNameQueryKey(
  params: Parameters<typeof client.api.v1.plugins>[0],
) {
  return ['api', '/api/v1/plugins/{npmName}', params] as const
}

export function getApiV1PluginsNpmNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.plugins>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PluginsNpmNameQueryKey>
  >({
    queryKey: getApiV1PluginsNpmNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .plugins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PluginsNpmName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsNpmNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PluginsNpmNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PluginsNpmName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsNpmNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PluginsNpmNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1PluginsNpmNameSettingsMutationKey() {
  return ['api', '/api/v1/plugins/{npmName}/settings', 'PUT'] as const
}

export function getPutApiV1PluginsNpmNameSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.plugins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PluginsNpmNameSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plugins(params).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PluginsNpmNameSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.plugins>['settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1PluginsNpmNameSettingsMutationOptions<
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

export function getApiV1PluginsNpmNamePublicSettingsQueryKey(
  params: Parameters<typeof client.api.v1.plugins>[0],
) {
  return ['api', '/api/v1/plugins/{npmName}/public-settings', params] as const
}

export function getApiV1PluginsNpmNamePublicSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PluginsNpmNamePublicSettingsQueryKey>
  >({
    queryKey: getApiV1PluginsNpmNamePublicSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .plugins(params)
        ['public-settings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PluginsNpmNamePublicSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsNpmNamePublicSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PluginsNpmNamePublicSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PluginsNpmNamePublicSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsNpmNamePublicSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['public-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PluginsNpmNamePublicSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1PluginsNpmNameRegisteredSettingsQueryKey(
  params: Parameters<typeof client.api.v1.plugins>[0],
) {
  return ['api', '/api/v1/plugins/{npmName}/registered-settings', params] as const
}

export function getApiV1PluginsNpmNameRegisteredSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PluginsNpmNameRegisteredSettingsQueryKey>
  >({
    queryKey: getApiV1PluginsNpmNameRegisteredSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .plugins(params)
        ['registered-settings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PluginsNpmNameRegisteredSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsNpmNameRegisteredSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PluginsNpmNameRegisteredSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PluginsNpmNameRegisteredSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plugins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PluginsNpmNameRegisteredSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.plugins>['registered-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PluginsNpmNameRegisteredSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1MetricsPlaybackMutationKey() {
  return ['api', '/api/v1/metrics/playback', 'POST'] as const
}

export function getPostApiV1MetricsPlaybackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metrics.playback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.metrics.playback.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.metrics.playback.post>[0]
      options?: Parameters<typeof client.api.v1.metrics.playback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetricsPlaybackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metrics.playback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MetricsPlayback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metrics.playback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.metrics.playback.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.metrics.playback.post>[0]
          options?: Parameters<typeof client.api.v1.metrics.playback.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1MetricsPlaybackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RunnersRegistrationTokensGenerateMutationKey() {
  return ['api', '/api/v1/runners/registration-tokens/generate', 'POST'] as const
}

export function getPostApiV1RunnersRegistrationTokensGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.runners)['registration-tokens']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1.runners)['registration-tokens']['generate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersRegistrationTokensGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners['registration-tokens'].generate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersRegistrationTokensGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.runners)['registration-tokens']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1.runners)['registration-tokens']['generate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
          >[0]
          options?: Parameters<
            (typeof client.api.v1.runners)['registration-tokens']['generate']['post']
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
  const mutationDefaults = getPostApiV1RunnersRegistrationTokensGenerateMutationOptions<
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

export function getDeleteApiV1RunnersRegistrationTokensRegistrationTokenIdMutationKey() {
  return ['api', '/api/v1/runners/registration-tokens/{registrationTokenId}', 'DELETE'] as const
}

export function getDeleteApiV1RunnersRegistrationTokensRegistrationTokenIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1.runners)['registration-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RunnersRegistrationTokensRegistrationTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners['registration-tokens'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RunnersRegistrationTokensRegistrationTokenId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1.runners)['registration-tokens']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1.runners)['registration-tokens']>['delete']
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
  const mutationDefaults =
    getDeleteApiV1RunnersRegistrationTokensRegistrationTokenIdMutationOptions<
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

export function getApiV1RunnersRegistrationTokensQueryKey(
  options?: Parameters<(typeof client.api.v1.runners)['registration-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/runners/registration-tokens', keyArgs] as const
}

export function getApiV1RunnersRegistrationTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.runners)['registration-tokens']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RunnersRegistrationTokensQueryKey>
  >({
    queryKey: getApiV1RunnersRegistrationTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.runners['registration-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1RunnersRegistrationTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RunnersRegistrationTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.runners)['registration-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1RunnersRegistrationTokensQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1RunnersRegistrationTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.runners)['registration-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RunnersRegistrationTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.runners)['registration-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1RunnersRegistrationTokensQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1RunnersRegisterMutationKey() {
  return ['api', '/api/v1/runners/register', 'POST'] as const
}

export function getPostApiV1RunnersRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.runners.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.runners.register.post>[0]
      options?: Parameters<typeof client.api.v1.runners.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.runners.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.runners.register.post>[0]
          options?: Parameters<typeof client.api.v1.runners.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RunnersUnregisterMutationKey() {
  return ['api', '/api/v1/runners/unregister', 'POST'] as const
}

export function getPostApiV1RunnersUnregisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.runners.unregister.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.runners.unregister.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.runners.unregister.post>[0]
      options?: Parameters<typeof client.api.v1.runners.unregister.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersUnregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.unregister.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersUnregister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.runners.unregister.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.runners.unregister.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.runners.unregister.post>[0]
          options?: Parameters<typeof client.api.v1.runners.unregister.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersUnregisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1RunnersRunnerIdMutationKey() {
  return ['api', '/api/v1/runners/{runnerId}', 'DELETE'] as const
}

export function getDeleteApiV1RunnersRunnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.runners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.runners>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RunnersRunnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RunnersRunnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.runners>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.runners>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1RunnersRunnerIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1RunnersQueryKey(options?: Parameters<typeof client.api.v1.runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/runners', keyArgs] as const
}

export function getApiV1RunnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.runners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RunnersQueryKey>
  >({
    queryKey: getApiV1RunnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.runners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Runners<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1RunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Runners<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.runners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1RunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1RunnersJobsRequestMutationKey() {
  return ['api', '/api/v1/runners/jobs/request', 'POST'] as const
}

export function getPostApiV1RunnersJobsRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.runners.jobs.request.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.runners.jobs.request.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.runners.jobs.request.post>[0]
      options?: Parameters<typeof client.api.v1.runners.jobs.request.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.jobs.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersJobsRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.runners.jobs.request.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.runners.jobs.request.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.runners.jobs.request.post>[0]
          options?: Parameters<typeof client.api.v1.runners.jobs.request.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersJobsRequestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RunnersJobsJobUUIDAcceptMutationKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/accept', 'POST'] as const
}

export function getPostApiV1RunnersJobsJobUUIDAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.runners.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsJobUUIDAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.jobs(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersJobsJobUUIDAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersJobsJobUUIDAcceptMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDAbortMutationKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/abort', 'POST'] as const
}

export function getPostApiV1RunnersJobsJobUUIDAbortMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.runners.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsJobUUIDAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.jobs(params).abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersJobsJobUUIDAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['abort']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersJobsJobUUIDAbortMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDUpdateMutationKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/update', 'POST'] as const
}

export function getPostApiV1RunnersJobsJobUUIDUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.runners.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsJobUUIDUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.jobs(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersJobsJobUUIDUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersJobsJobUUIDUpdateMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDErrorMutationKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/error', 'POST'] as const
}

export function getPostApiV1RunnersJobsJobUUIDErrorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.runners.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsJobUUIDErrorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.jobs(params).error.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersJobsJobUUIDError<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['error']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersJobsJobUUIDErrorMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDSuccessMutationKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/success', 'POST'] as const
}

export function getPostApiV1RunnersJobsJobUUIDSuccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.runners.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsJobUUIDSuccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.jobs(params).success.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersJobsJobUUIDSuccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['success']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersJobsJobUUIDSuccessMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioMutationKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/max-quality/audio',
    'POST',
  ] as const
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners
        .jobs(params)
        .files.videos(params2)
        ['max-quality'].audio.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityMutationKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/max-quality',
    'POST',
  ] as const
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners
        .jobs(params)
        .files.videos(params2)
        ['max-quality'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityMutationKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/thumbnails/max-quality',
    'POST',
  ] as const
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners
        .jobs(params)
        .files.videos(params2)
        .thumbnails['max-quality'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityMutationKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/previews/max-quality',
    'POST',
  ] as const
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners
        .jobs(params)
        .files.videos(params2)
        .previews['max-quality'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameMutationKey() {
  return [
    'api',
    '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/studio/task-files/{filename}',
    'POST',
  ] as const
}

export function getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
    >['studio']['task-files']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners
        .jobs(params)
        .files.videos(params2)
        .studio['task-files'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.runners.jobs>['files']['videos']
    >['studio']['task-files']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameMutationOptions<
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

export function getPostApiV1RunnersJobsJobUUIDCancelMutationKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}/cancel', 'POST'] as const
}

export function getPostApiV1RunnersJobsJobUUIDCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.runners.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RunnersJobsJobUUIDCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.jobs(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RunnersJobsJobUUIDCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1RunnersJobsJobUUIDCancelMutationOptions<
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

export function getDeleteApiV1RunnersJobsJobUUIDMutationKey() {
  return ['api', '/api/v1/runners/jobs/{jobUUID}', 'DELETE'] as const
}

export function getDeleteApiV1RunnersJobsJobUUIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.runners.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RunnersJobsJobUUIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.runners.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RunnersJobsJobUUID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.runners.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.runners.jobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.runners.jobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1RunnersJobsJobUUIDMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1RunnersJobsQueryKey(
  options?: Parameters<typeof client.api.v1.runners.jobs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/runners/jobs', keyArgs] as const
}

export function getApiV1RunnersJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.runners.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RunnersJobsQueryKey>
  >({
    queryKey: getApiV1RunnersJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.runners.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1RunnersJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RunnersJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.runners.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1RunnersJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1RunnersJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.runners.jobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RunnersJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.runners.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1RunnersJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsQueryKey(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['policies']['accounts']>[0],
) {
  return ['api', '/api/v1/automatic-tags/policies/accounts/{accountName}/comments', params] as const
}

export function getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1)['automatic-tags']['policies']['accounts']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['accounts']>['comments']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsQueryKey>
  >({
    queryKey: getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['automatic-tags'].policies
        .accounts(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AutomaticTagsPoliciesAccountsAccountNameComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1)['automatic-tags']['policies']['accounts']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.api.v1)['automatic-tags']['policies']['accounts']
      >['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AutomaticTagsPoliciesAccountsAccountNameComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1)['automatic-tags']['policies']['accounts']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.api.v1)['automatic-tags']['policies']['accounts']
      >['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsMutationKey() {
  return ['api', '/api/v1/automatic-tags/policies/accounts/{accountName}/comments', 'PUT'] as const
}

export function getPutApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['automatic-tags']['policies']['accounts']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['automatic-tags'].policies
        .accounts(params)
        .comments.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['policies']['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsMutationOptions<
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

export function getApiV1AutomaticTagsAccountsAccountNameAvailableQueryKey(
  params: Parameters<(typeof client.api.v1)['automatic-tags']['accounts']>[0],
) {
  return ['api', '/api/v1/automatic-tags/accounts/{accountName}/available', params] as const
}

export function getApiV1AutomaticTagsAccountsAccountNameAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AutomaticTagsAccountsAccountNameAvailableQueryKey>
  >({
    queryKey: getApiV1AutomaticTagsAccountsAccountNameAvailableQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['automatic-tags']
        .accounts(params)
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AutomaticTagsAccountsAccountNameAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AutomaticTagsAccountsAccountNameAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AutomaticTagsAccountsAccountNameAvailableQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AutomaticTagsAccountsAccountNameAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AutomaticTagsAccountsAccountNameAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['automatic-tags']['accounts']>['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AutomaticTagsAccountsAccountNameAvailableQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AutomaticTagsServerAvailableQueryKey() {
  return ['api', '/api/v1/automatic-tags/server/available'] as const
}

export function getApiV1AutomaticTagsServerAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AutomaticTagsServerAvailableQueryKey>
  >({
    queryKey: getApiV1AutomaticTagsServerAvailableQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['automatic-tags'].server.available.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AutomaticTagsServerAvailable<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AutomaticTagsServerAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AutomaticTagsServerAvailableQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AutomaticTagsServerAvailable<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AutomaticTagsServerAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['automatic-tags']['server']['available']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AutomaticTagsServerAvailableQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AutomaticTagsPoliciesServerVideosQueryKey() {
  return ['api', '/api/v1/automatic-tags/policies/server/videos'] as const
}

export function getApiV1AutomaticTagsPoliciesServerVideosQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AutomaticTagsPoliciesServerVideosQueryKey>
  >({
    queryKey: getApiV1AutomaticTagsPoliciesServerVideosQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['automatic-tags'].policies.server.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AutomaticTagsPoliciesServerVideos<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AutomaticTagsPoliciesServerVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AutomaticTagsPoliciesServerVideosQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AutomaticTagsPoliciesServerVideos<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AutomaticTagsPoliciesServerVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AutomaticTagsPoliciesServerVideosQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1AutomaticTagsPoliciesServerVideosMutationKey() {
  return ['api', '/api/v1/automatic-tags/policies/server/videos', 'PUT'] as const
}

export function getPutApiV1AutomaticTagsPoliciesServerVideosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AutomaticTagsPoliciesServerVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['automatic-tags'].policies.server.videos.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AutomaticTagsPoliciesServerVideos<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
          >[0]
          options?: Parameters<
            (typeof client.api.v1)['automatic-tags']['policies']['server']['videos']['put']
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
  const mutationDefaults = getPutApiV1AutomaticTagsPoliciesServerVideosMutationOptions<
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

export function getApiV1WatchedWordsAccountsAccountNameListsQueryKey(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
) {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/lists', params] as const
}

export function getApiV1WatchedWordsAccountsAccountNameListsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WatchedWordsAccountsAccountNameListsQueryKey>
  >({
    queryKey: getApiV1WatchedWordsAccountsAccountNameListsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['watched-words']
        .accounts(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1WatchedWordsAccountsAccountNameLists<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchedWordsAccountsAccountNameListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1WatchedWordsAccountsAccountNameListsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1WatchedWordsAccountsAccountNameLists<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchedWordsAccountsAccountNameListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1WatchedWordsAccountsAccountNameListsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1WatchedWordsAccountsAccountNameListsMutationKey() {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/lists', 'POST'] as const
}

export function getPostApiV1WatchedWordsAccountsAccountNameListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WatchedWordsAccountsAccountNameListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words']
        .accounts(params)
        .lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1WatchedWordsAccountsAccountNameLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']['post']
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
  const mutationDefaults = getPostApiV1WatchedWordsAccountsAccountNameListsMutationOptions<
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

export function getPutApiV1WatchedWordsAccountsAccountNameListsListIdMutationKey() {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/lists/{listId}', 'PUT'] as const
}

export function getPutApiV1WatchedWordsAccountsAccountNameListsListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>[0],
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1WatchedWordsAccountsAccountNameListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words']
        .accounts(params)
        .lists(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1WatchedWordsAccountsAccountNameListsListIdMutationOptions<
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

export function getDeleteApiV1WatchedWordsAccountsAccountNameListsListIdMutationKey() {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/lists/{listId}', 'DELETE'] as const
}

export function getDeleteApiV1WatchedWordsAccountsAccountNameListsListIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1WatchedWordsAccountsAccountNameListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words']
        .accounts(params)
        .lists(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1WatchedWordsAccountsAccountNameListsListIdMutationOptions<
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

export function getApiV1WatchedWordsServerListsQueryKey() {
  return ['api', '/api/v1/watched-words/server/lists'] as const
}

export function getApiV1WatchedWordsServerListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WatchedWordsServerListsQueryKey>
  >({
    queryKey: getApiV1WatchedWordsServerListsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['watched-words'].server.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1WatchedWordsServerLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchedWordsServerListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1WatchedWordsServerListsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1WatchedWordsServerLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchedWordsServerListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1WatchedWordsServerListsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1WatchedWordsServerListsMutationKey() {
  return ['api', '/api/v1/watched-words/server/lists', 'POST'] as const
}

export function getPostApiV1WatchedWordsServerListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WatchedWordsServerListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words'].server.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1WatchedWordsServerLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']['post']>[0]
          options?: Parameters<
            (typeof client.api.v1)['watched-words']['server']['lists']['post']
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
  const mutationDefaults = getPostApiV1WatchedWordsServerListsMutationOptions<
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

export function getPutApiV1WatchedWordsServerListsListIdMutationKey() {
  return ['api', '/api/v1/watched-words/server/lists/{listId}', 'PUT'] as const
}

export function getPutApiV1WatchedWordsServerListsListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1WatchedWordsServerListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words'].server
        .lists(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1WatchedWordsServerListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['put']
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
  const mutationDefaults = getPutApiV1WatchedWordsServerListsListIdMutationOptions<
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

export function getDeleteApiV1WatchedWordsServerListsListIdMutationKey() {
  return ['api', '/api/v1/watched-words/server/lists/{listId}', 'DELETE'] as const
}

export function getDeleteApiV1WatchedWordsServerListsListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1WatchedWordsServerListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words'].server
        .lists(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1WatchedWordsServerListsListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['server']['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['lists']>['delete']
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
  const mutationDefaults = getDeleteApiV1WatchedWordsServerListsListIdMutationOptions<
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

export function getApiV1WatchedWordsAccountsAccountNameSubscriptionsQueryKey(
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

export function getApiV1WatchedWordsAccountsAccountNameSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WatchedWordsAccountsAccountNameSubscriptionsQueryKey>
  >({
    queryKey: getApiV1WatchedWordsAccountsAccountNameSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['watched-words']
        .accounts(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1WatchedWordsAccountsAccountNameSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api.v1)['watched-words']['accounts']
              >['subscriptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchedWordsAccountsAccountNameSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1WatchedWordsAccountsAccountNameSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1WatchedWordsAccountsAccountNameSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api.v1)['watched-words']['accounts']
              >['subscriptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchedWordsAccountsAccountNameSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1WatchedWordsAccountsAccountNameSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1WatchedWordsAccountsAccountNameSubscriptionsMutationKey() {
  return ['api', '/api/v1/watched-words/accounts/{accountName}/subscriptions', 'POST'] as const
}

export function getPostApiV1WatchedWordsAccountsAccountNameSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WatchedWordsAccountsAccountNameSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words']
        .accounts(params)
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api.v1)['watched-words']['accounts']
              >['subscriptions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']['post']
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
  const mutationDefaults = getPostApiV1WatchedWordsAccountsAccountNameSubscriptionsMutationOptions<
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

export function getDeleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdMutationKey() {
  return [
    'api',
    '/api/v1/watched-words/accounts/{accountName}/subscriptions/{id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words']
        .accounts(params)
        .subscriptions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.v1)['watched-words']['accounts']>['subscriptions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdMutationOptions<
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

export function getApiV1WatchedWordsServerSubscriptionsQueryKey(
  options?: Parameters<
    (typeof client.api.v1)['watched-words']['server']['subscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/watched-words/server/subscriptions', keyArgs] as const
}

export function getApiV1WatchedWordsServerSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.api.v1)['watched-words']['server']['subscriptions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WatchedWordsServerSubscriptionsQueryKey>
  >({
    queryKey: getApiV1WatchedWordsServerSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['watched-words'].server.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1WatchedWordsServerSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchedWordsServerSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.api.v1)['watched-words']['server']['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1WatchedWordsServerSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1WatchedWordsServerSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchedWordsServerSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.api.v1)['watched-words']['server']['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1WatchedWordsServerSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1WatchedWordsServerSubscriptionsMutationKey() {
  return ['api', '/api/v1/watched-words/server/subscriptions', 'POST'] as const
}

export function getPostApiV1WatchedWordsServerSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WatchedWordsServerSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words'].server.subscriptions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1WatchedWordsServerSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
          >[0]
          options?: Parameters<
            (typeof client.api.v1)['watched-words']['server']['subscriptions']['post']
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
  const mutationDefaults = getPostApiV1WatchedWordsServerSubscriptionsMutationOptions<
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

export function getDeleteApiV1WatchedWordsServerSubscriptionsIdMutationKey() {
  return ['api', '/api/v1/watched-words/server/subscriptions/{id}', 'DELETE'] as const
}

export function getDeleteApiV1WatchedWordsServerSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['watched-words']['server']['subscriptions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1WatchedWordsServerSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['watched-words'].server
        .subscriptions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['watched-words']['server']['subscriptions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api.v1)['watched-words']['server']['subscriptions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['watched-words']['server']['subscriptions']>['delete']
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
  const mutationDefaults = getDeleteApiV1WatchedWordsServerSubscriptionsIdMutationOptions<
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

export function getPostApiV1ClientConfigUpdateLanguageMutationKey() {
  return ['api', '/api/v1/client-config/update-language', 'POST'] as const
}

export function getPostApiV1ClientConfigUpdateLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-config']['update-language']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['client-config']['update-language']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['client-config']['update-language']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['client-config']['update-language']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientConfigUpdateLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['client-config']['update-language'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientConfigUpdateLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-config']['update-language']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-config']['update-language']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['client-config']['update-language']['post']>[0]
          options?: Parameters<
            (typeof client.api.v1)['client-config']['update-language']['post']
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
  const mutationDefaults = getPostApiV1ClientConfigUpdateLanguageMutationOptions<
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

export function getPostApiV1ClientConfigUpdateInterfaceLanguageMutationKey() {
  return ['api', '/api/v1/client-config/update-interface-language', 'POST'] as const
}

export function getPostApiV1ClientConfigUpdateInterfaceLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-config']['update-interface-language']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['client-config']['update-interface-language']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1)['client-config']['update-interface-language']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['client-config']['update-interface-language']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientConfigUpdateInterfaceLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['client-config'][
        'update-interface-language'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientConfigUpdateInterfaceLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-config']['update-interface-language']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['client-config']['update-interface-language']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1)['client-config']['update-interface-language']['post']
          >[0]
          options?: Parameters<
            (typeof client.api.v1)['client-config']['update-interface-language']['post']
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
  const mutationDefaults = getPostApiV1ClientConfigUpdateInterfaceLanguageMutationOptions<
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

export function getApiV1VideoChannelsChannelHandleCollaboratorsQueryKey(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
) {
  return ['api', '/api/v1/video-channels/{channelHandle}/collaborators', params] as const
}

export function getApiV1VideoChannelsChannelHandleCollaboratorsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoChannelsChannelHandleCollaboratorsQueryKey>
  >({
    queryKey: getApiV1VideoChannelsChannelHandleCollaboratorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-channels'](params).collaborators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoChannelsChannelHandleCollaborators<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1VideoChannelsChannelHandleCollaboratorsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoChannelsChannelHandleCollaborators<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoChannelsChannelHandleCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1VideoChannelsChannelHandleCollaboratorsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsInviteMutationKey() {
  return ['api', '/api/v1/video-channels/{channelHandle}/collaborators/invite', 'POST'] as const
}

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsInviteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['video-channels']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoChannelsChannelHandleCollaboratorsInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](
        params,
      ).collaborators.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api.v1)['video-channels']
              >['collaborators']['invite']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']['invite']['post']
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
  const mutationDefaults = getPostApiV1VideoChannelsChannelHandleCollaboratorsInviteMutationOptions<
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

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptMutationKey() {
  return [
    'api',
    '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}/accept',
    'POST',
  ] as const
}

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params)
        .collaborators(params2)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptMutationOptions<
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

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectMutationKey() {
  return [
    'api',
    '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}/reject',
    'POST',
  ] as const
}

export function getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params)
        .collaborators(params2)
        .reject.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectMutationOptions<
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

export function getDeleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdMutationKey() {
  return [
    'api',
    '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-channels'](params)
        .collaborators(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['video-channels']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['video-channels']>['collaborators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdMutationOptions<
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
