import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getOauthAccessTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.access_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.get>>['error'], null>,
>(options: Parameters<typeof client.oauth.access_token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.access_token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAccessTokenQueryKey>
  >({
    queryKey: getOauthAccessTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.access_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauthAccessToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.access_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOauthAccessTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.access_token.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOauthAccessTokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOauthRequestTokenQueryKey(
  options: Parameters<typeof client.oauth.request_token.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/request_token', keyArgs] as const
}

export function getOauthRequestTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.request_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.request_token.get>>['error'], null>,
>(options: Parameters<typeof client.oauth.request_token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.request_token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthRequestTokenQueryKey>
  >({
    queryKey: getOauthRequestTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.request_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauthRequestToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.oauth.request_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.request_token.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.request_token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOauthRequestTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.request_token.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOauthRequestTokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function getRestMethodFlickrFavoritesGetContextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.favorites.getContext']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrFavoritesGetContextQueryKey>
  >({
    queryKey: getRestMethodFlickrFavoritesGetContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.favorites.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrFavoritesGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getContext']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrFavoritesGetContextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.favorites.getContext']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrFavoritesGetContextQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrFavoritesGetListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.favorites.getList']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrFavoritesGetListQueryKey>
  >({
    queryKey: getRestMethodFlickrFavoritesGetListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.favorites.getList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrFavoritesGetList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.favorites.getList']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrFavoritesGetListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.favorites.getList']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrFavoritesGetListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrGalleriesGetPhotosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrGalleriesGetPhotosQueryKey>
  >({
    queryKey: getRestMethodFlickrGalleriesGetPhotosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.galleries.getPhotos'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrGalleriesGetPhotos<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrGalleriesGetPhotosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.galleries.getPhotos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrGalleriesGetPhotosQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryOptions<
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
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryKey>
  >({
    queryKey: getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.groups.discuss.replies.getInfo'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrGroupsDiscussRepliesGetInfo<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['rest?method=flickr.groups.discuss.replies.getInfo']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrGroupsDiscussRepliesGetInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryOptions<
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
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryKey>
  >({
    queryKey: getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.groups.discuss.topics.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrGroupsDiscussTopicsGetInfo<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['rest?method=flickr.groups.discuss.topics.getInfo']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrGroupsDiscussTopicsGetInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrGroupsDiscussTopicsGetListQueryOptions<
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
  options: Parameters<
    (typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrGroupsDiscussTopicsGetListQueryKey>
  >({
    queryKey: getRestMethodFlickrGroupsDiscussTopicsGetListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.groups.discuss.topics.getList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrGroupsDiscussTopicsGetList<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrGroupsDiscussTopicsGetListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['rest?method=flickr.groups.discuss.topics.getList']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrGroupsDiscussTopicsGetListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrGroupsGetInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.groups.getInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrGroupsGetInfoQueryKey>
  >({
    queryKey: getRestMethodFlickrGroupsGetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.groups.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrGroupsGetInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.getInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrGroupsGetInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.groups.getInfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrGroupsGetInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrGroupsPoolsGetContextQueryOptions<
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
>(options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrGroupsPoolsGetContextQueryKey>
  >({
    queryKey: getRestMethodFlickrGroupsPoolsGetContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.groups.pools.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrGroupsPoolsGetContext<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrGroupsPoolsGetContextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getContext']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrGroupsPoolsGetContextQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrGroupsPoolsGetPhotosQueryOptions<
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
>(options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrGroupsPoolsGetPhotosQueryKey>
  >({
    queryKey: getRestMethodFlickrGroupsPoolsGetPhotosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.groups.pools.getPhotos'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrGroupsPoolsGetPhotos<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrGroupsPoolsGetPhotosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.groups.pools.getPhotos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrGroupsPoolsGetPhotosQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPeopleGetInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.people.getInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPeopleGetInfoQueryKey>
  >({
    queryKey: getRestMethodFlickrPeopleGetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.people.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPeopleGetInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPeopleGetInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.people.getInfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPeopleGetInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPeopleGetPhotosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.people.getPhotos']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPeopleGetPhotosQueryKey>
  >({
    queryKey: getRestMethodFlickrPeopleGetPhotosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.people.getPhotos'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPeopleGetPhotos<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.people.getPhotos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPeopleGetPhotosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.people.getPhotos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPeopleGetPhotosQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotolistGetContextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photolist.getContext']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotolistGetContextQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotolistGetContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photolist.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotolistGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photolist.getContext']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotolistGetContextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photolist.getContext']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotolistGetContextQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotosGetContextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photos.getContext']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosGetContextQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosGetContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photos.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getContext']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosGetContextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.getContext']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosGetContextQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotosGetExifQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photos.getExif']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosGetExifQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosGetExifQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photos.getExif'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosGetExif<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getExif']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosGetExifQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.getExif']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosGetExifQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotosGetInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photos.getInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosGetInfoQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosGetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photos.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosGetInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosGetInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.getInfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosGetInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotosGetSizesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photos.getSizes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosGetSizesQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosGetSizesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photos.getSizes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosGetSizes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.getSizes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosGetSizesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.getSizes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosGetSizesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotosLicensesGetInfoQueryOptions<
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
>(options: Parameters<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosLicensesGetInfoQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosLicensesGetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photos.licenses.getInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosLicensesGetInfo<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosLicensesGetInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.licenses.getInfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosLicensesGetInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRestMethodFlickrPhotosSearchQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.photos.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest?method=flickr.photos.search', '/rest?method=flickr.photos.search', keyArgs] as const
}

export function getRestMethodFlickrPhotosSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photos.search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosSearchQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photos.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photos.search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photos.search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosSearchQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotosetsGetContextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photosets.getContext']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosetsGetContextQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosetsGetContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photosets.getContext'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosetsGetContext<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getContext']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosetsGetContextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photosets.getContext']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosetsGetContextQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotosetsGetListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photosets.getList']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosetsGetListQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosetsGetListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photosets.getList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosetsGetList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getList']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosetsGetListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photosets.getList']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosetsGetListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function getRestMethodFlickrPhotosetsGetPhotosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrPhotosetsGetPhotosQueryKey>
  >({
    queryKey: getRestMethodFlickrPhotosetsGetPhotosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.photosets.getPhotos'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrPhotosetsGetPhotos<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrPhotosetsGetPhotosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.photosets.getPhotos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getRestMethodFlickrPhotosetsGetPhotosQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRestMethodFlickrTestEchoQueryKey(
  options: Parameters<(typeof client)['rest?method=flickr.test.echo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest?method=flickr.test.echo', '/rest?method=flickr.test.echo', keyArgs] as const
}

export function getRestMethodFlickrTestEchoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['rest?method=flickr.test.echo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestMethodFlickrTestEchoQueryKey>
  >({
    queryKey: getRestMethodFlickrTestEchoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rest?method=flickr.test.echo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRestMethodFlickrTestEcho<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rest?method=flickr.test.echo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRestMethodFlickrTestEchoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rest?method=flickr.test.echo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRestMethodFlickrTestEchoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.upload.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.upload.post>[0]
            options?: Parameters<typeof client.upload.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
