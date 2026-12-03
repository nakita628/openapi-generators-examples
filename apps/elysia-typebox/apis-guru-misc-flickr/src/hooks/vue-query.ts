import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getOauthKey() {
  return ['oauth'] as const
}

export function getRestMethodFlickrFavoritesGetContextKey() {
  return ['rest?method=flickr.favorites.getContext'] as const
}

export function getRestMethodFlickrFavoritesGetListKey() {
  return ['rest?method=flickr.favorites.getList'] as const
}

export function getRestMethodFlickrGalleriesGetPhotosKey() {
  return ['rest?method=flickr.galleries.getPhotos'] as const
}

export function getRestMethodFlickrGroupsDiscussRepliesGetInfoKey() {
  return ['rest?method=flickr.groups.discuss.replies.getInfo'] as const
}

export function getRestMethodFlickrGroupsDiscussTopicsGetInfoKey() {
  return ['rest?method=flickr.groups.discuss.topics.getInfo'] as const
}

export function getRestMethodFlickrGroupsDiscussTopicsGetListKey() {
  return ['rest?method=flickr.groups.discuss.topics.getList'] as const
}

export function getRestMethodFlickrGroupsGetInfoKey() {
  return ['rest?method=flickr.groups.getInfo'] as const
}

export function getRestMethodFlickrGroupsPoolsGetContextKey() {
  return ['rest?method=flickr.groups.pools.getContext'] as const
}

export function getRestMethodFlickrGroupsPoolsGetPhotosKey() {
  return ['rest?method=flickr.groups.pools.getPhotos'] as const
}

export function getRestMethodFlickrPeopleGetInfoKey() {
  return ['rest?method=flickr.people.getInfo'] as const
}

export function getRestMethodFlickrPeopleGetPhotosKey() {
  return ['rest?method=flickr.people.getPhotos'] as const
}

export function getRestMethodFlickrPhotolistGetContextKey() {
  return ['rest?method=flickr.photolist.getContext'] as const
}

export function getRestMethodFlickrPhotosGetContextKey() {
  return ['rest?method=flickr.photos.getContext'] as const
}

export function getRestMethodFlickrPhotosGetExifKey() {
  return ['rest?method=flickr.photos.getExif'] as const
}

export function getRestMethodFlickrPhotosGetInfoKey() {
  return ['rest?method=flickr.photos.getInfo'] as const
}

export function getRestMethodFlickrPhotosGetSizesKey() {
  return ['rest?method=flickr.photos.getSizes'] as const
}

export function getRestMethodFlickrPhotosLicensesGetInfoKey() {
  return ['rest?method=flickr.photos.licenses.getInfo'] as const
}

export function getRestMethodFlickrPhotosSearchKey() {
  return ['rest?method=flickr.photos.search'] as const
}

export function getRestMethodFlickrPhotosetsGetContextKey() {
  return ['rest?method=flickr.photosets.getContext'] as const
}

export function getRestMethodFlickrPhotosetsGetListKey() {
  return ['rest?method=flickr.photosets.getList'] as const
}

export function getRestMethodFlickrPhotosetsGetPhotosKey() {
  return ['rest?method=flickr.photosets.getPhotos'] as const
}

export function getRestMethodFlickrTestEchoKey() {
  return ['rest?method=flickr.test.echo'] as const
}

export function getUploadKey() {
  return ['upload'] as const
}

export function getOauthAccessTokenQueryKey(
  options: Parameters<typeof client.oauth.access_token.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/access_token', keyArgs] as const
}

export function getOauthAccessTokenQueryOptions(
  options: Parameters<typeof client.oauth.access_token.get>[0],
) {
  return {
    queryKey: getOauthAccessTokenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth.access_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauthAccessToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.access_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauthAccessTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.access_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauthAccessTokenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth.access_token.get({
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

export function getOauthRequestTokenQueryKey(
  options: Parameters<typeof client.oauth.request_token.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/request_token', keyArgs] as const
}

export function getOauthRequestTokenQueryOptions(
  options: Parameters<typeof client.oauth.request_token.get>[0],
) {
  return {
    queryKey: getOauthRequestTokenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth.request_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauthRequestToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.request_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.request_token.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.request_token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.oauth.request_token.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauthRequestTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.request_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauthRequestTokenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth.request_token.get({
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

export function getRestMethodFlickrFavoritesGetContextQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.favorites.getContext']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.favorites.getContext',
    '/rest?method=flickr.favorites.getContext',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrFavoritesGetContextQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.favorites.getContext']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrFavoritesGetContextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.favorites.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrFavoritesGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrFavoritesGetContextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.favorites.getContext']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrFavoritesGetContextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.favorites.getContext'].get({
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

export function getRestMethodFlickrFavoritesGetListQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.favorites.getList']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.favorites.getList',
    '/rest?method=flickr.favorites.getList',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrFavoritesGetListQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.favorites.getList']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrFavoritesGetListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.favorites.getList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrFavoritesGetList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrFavoritesGetListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.favorites.getList']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrFavoritesGetListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.favorites.getList'].get({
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

export function getRestMethodFlickrGalleriesGetPhotosQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.galleries.getPhotos',
    '/rest?method=flickr.galleries.getPhotos',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrGalleriesGetPhotosQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrGalleriesGetPhotosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.galleries.getPhotos'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrGalleriesGetPhotos<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrGalleriesGetPhotosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrGalleriesGetPhotosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.galleries.getPhotos'].get({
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

export function getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryKey(
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.groups.discuss.replies.getInfo',
    '/rest?method=flickr.groups.discuss.replies.getInfo',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryOptions(
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']
  >[0],
) {
  return {
    queryKey: getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.groups.discuss.replies.getInfo'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrGroupsDiscussRepliesGetInfo<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client[
          'rest?method=flickr.groups.discuss.replies.getInfo'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryKey(
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.groups.discuss.topics.getInfo',
    '/rest?method=flickr.groups.discuss.topics.getInfo',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryOptions(
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']
  >[0],
) {
  return {
    queryKey: getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.groups.discuss.topics.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrGroupsDiscussTopicsGetInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client[
          'rest?method=flickr.groups.discuss.topics.getInfo'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestMethodFlickrGroupsDiscussTopicsGetListQueryKey(
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.groups.discuss.topics.getList',
    '/rest?method=flickr.groups.discuss.topics.getList',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrGroupsDiscussTopicsGetListQueryOptions(
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']
  >[0],
) {
  return {
    queryKey: getRestMethodFlickrGroupsDiscussTopicsGetListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.groups.discuss.topics.getList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrGroupsDiscussTopicsGetList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrGroupsDiscussTopicsGetListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrGroupsDiscussTopicsGetListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client[
          'rest?method=flickr.groups.discuss.topics.getList'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestMethodFlickrGroupsGetInfoQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.groups.getInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.groups.getInfo',
    '/rest?method=flickr.groups.getInfo',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrGroupsGetInfoQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.groups.getInfo']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrGroupsGetInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.groups.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrGroupsGetInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrGroupsGetInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.groups.getInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrGroupsGetInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.groups.getInfo'].get({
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

export function getRestMethodFlickrGroupsPoolsGetContextQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.groups.pools.getContext',
    '/rest?method=flickr.groups.pools.getContext',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrGroupsPoolsGetContextQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrGroupsPoolsGetContextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.groups.pools.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrGroupsPoolsGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrGroupsPoolsGetContextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrGroupsPoolsGetContextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.groups.pools.getContext'].get({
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

export function getRestMethodFlickrGroupsPoolsGetPhotosQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.groups.pools.getPhotos',
    '/rest?method=flickr.groups.pools.getPhotos',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrGroupsPoolsGetPhotosQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrGroupsPoolsGetPhotosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.groups.pools.getPhotos'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrGroupsPoolsGetPhotos<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrGroupsPoolsGetPhotosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrGroupsPoolsGetPhotosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.groups.pools.getPhotos'].get({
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

export function getRestMethodFlickrPeopleGetInfoQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.people.getInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.people.getInfo',
    '/rest?method=flickr.people.getInfo',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPeopleGetInfoQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.people.getInfo']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPeopleGetInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.people.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPeopleGetInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPeopleGetInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.people.getInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPeopleGetInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.people.getInfo'].get({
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

export function getRestMethodFlickrPeopleGetPhotosQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.people.getPhotos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.people.getPhotos',
    '/rest?method=flickr.people.getPhotos',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPeopleGetPhotosQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.people.getPhotos']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPeopleGetPhotosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.people.getPhotos'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPeopleGetPhotos<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPeopleGetPhotosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.people.getPhotos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPeopleGetPhotosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.people.getPhotos'].get({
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

export function getRestMethodFlickrPhotolistGetContextQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photolist.getContext']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photolist.getContext',
    '/rest?method=flickr.photolist.getContext',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotolistGetContextQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photolist.getContext']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotolistGetContextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photolist.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotolistGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotolistGetContextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photolist.getContext']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotolistGetContextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photolist.getContext'].get({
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

export function getRestMethodFlickrPhotosGetContextQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photos.getContext']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photos.getContext',
    '/rest?method=flickr.photos.getContext',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotosGetContextQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photos.getContext']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosGetContextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photos.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosGetContextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.getContext']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosGetContextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photos.getContext'].get({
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

export function getRestMethodFlickrPhotosGetExifQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photos.getExif']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photos.getExif',
    '/rest?method=flickr.photos.getExif',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotosGetExifQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photos.getExif']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosGetExifQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photos.getExif'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosGetExif<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosGetExifQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.getExif']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosGetExifQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photos.getExif'].get({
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

export function getRestMethodFlickrPhotosGetInfoQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photos.getInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photos.getInfo',
    '/rest?method=flickr.photos.getInfo',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotosGetInfoQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photos.getInfo']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosGetInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photos.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosGetInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosGetInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.getInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosGetInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photos.getInfo'].get({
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

export function getRestMethodFlickrPhotosGetSizesQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photos.getSizes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photos.getSizes',
    '/rest?method=flickr.photos.getSizes',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotosGetSizesQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photos.getSizes']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosGetSizesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photos.getSizes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosGetSizes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosGetSizesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.getSizes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosGetSizesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photos.getSizes'].get({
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

export function getRestMethodFlickrPhotosLicensesGetInfoQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photos.licenses.getInfo',
    '/rest?method=flickr.photos.licenses.getInfo',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotosLicensesGetInfoQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosLicensesGetInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photos.licenses.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosLicensesGetInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosLicensesGetInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosLicensesGetInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photos.licenses.getInfo'].get({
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

export function getRestMethodFlickrPhotosSearchQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photos.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest?method=flickr.photos.search', '/rest?method=flickr.photos.search', keyArgs] as const
}

export function getRestMethodFlickrPhotosSearchQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photos.search']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photos.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photos.search'].get({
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

export function getRestMethodFlickrPhotosetsGetContextQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photosets.getContext']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photosets.getContext',
    '/rest?method=flickr.photosets.getContext',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotosetsGetContextQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photosets.getContext']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosetsGetContextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photosets.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosetsGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosetsGetContextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photosets.getContext']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosetsGetContextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photosets.getContext'].get({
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

export function getRestMethodFlickrPhotosetsGetListQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photosets.getList']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photosets.getList',
    '/rest?method=flickr.photosets.getList',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotosetsGetListQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photosets.getList']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosetsGetListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photosets.getList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosetsGetList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosetsGetListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photosets.getList']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosetsGetListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photosets.getList'].get({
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

export function getRestMethodFlickrPhotosetsGetPhotosQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest?method=flickr.photosets.getPhotos',
    '/rest?method=flickr.photosets.getPhotos',
    keyArgs,
  ] as const
}

export function getRestMethodFlickrPhotosetsGetPhotosQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrPhotosetsGetPhotosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.photosets.getPhotos'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrPhotosetsGetPhotos<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrPhotosetsGetPhotosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrPhotosetsGetPhotosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.photosets.getPhotos'].get({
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

export function getRestMethodFlickrTestEchoQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.test.echo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest?method=flickr.test.echo', '/rest?method=flickr.test.echo', keyArgs] as const
}

export function getRestMethodFlickrTestEchoQueryOptions(
  options: Parameters<(typeof client)['rest?method=flickr.test.echo']['get']>[0],
) {
  return {
    queryKey: getRestMethodFlickrTestEchoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rest?method=flickr.test.echo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestMethodFlickrTestEcho<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestMethodFlickrTestEchoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.test.echo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestMethodFlickrTestEchoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rest?method=flickr.test.echo'].get({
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

export function getPostUploadMutationKey() {
  return ['upload', '/upload', 'POST'] as const
}

export function getPostUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.upload.post>[0]
      options?: Parameters<typeof client.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.upload.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.upload.post>[0]
            options?: Parameters<typeof client.upload.post>[1]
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
  const mutationDefaults = getPostUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
