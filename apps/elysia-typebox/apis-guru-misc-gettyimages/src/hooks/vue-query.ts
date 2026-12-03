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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3AffiliatesSearchImagesQueryKey(
  options?: Parameters<typeof client.v3.affiliates.search.images.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/affiliates/search/images', keyArgs] as const
}

export function getV3AffiliatesSearchImagesQueryOptions(
  options?: Parameters<typeof client.v3.affiliates.search.images.get>[0],
) {
  return {
    queryKey: getV3AffiliatesSearchImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.affiliates.search.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3AffiliatesSearchImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.affiliates.search.images.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.affiliates.search.images.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.affiliates.search.images.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.affiliates.search.images.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3AffiliatesSearchImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.affiliates.search.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3AffiliatesSearchImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.affiliates.search.images.get({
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

export function getV3AffiliatesSearchVideosQueryKey(
  options?: Parameters<typeof client.v3.affiliates.search.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/affiliates/search/videos', keyArgs] as const
}

export function getV3AffiliatesSearchVideosQueryOptions(
  options?: Parameters<typeof client.v3.affiliates.search.videos.get>[0],
) {
  return {
    queryKey: getV3AffiliatesSearchVideosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.affiliates.search.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3AffiliatesSearchVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.affiliates.search.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.affiliates.search.videos.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.affiliates.search.videos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.affiliates.search.videos.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3AffiliatesSearchVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.affiliates.search.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3AffiliatesSearchVideosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.affiliates.search.videos.get({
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

export function getV3ArtistsImagesQueryKey(
  options?: Parameters<typeof client.v3.artists.images.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/artists/images', keyArgs] as const
}

export function getV3ArtistsImagesQueryOptions(
  options?: Parameters<typeof client.v3.artists.images.get>[0],
) {
  return {
    queryKey: getV3ArtistsImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.artists.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3ArtistsImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.artists.images.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.artists.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.artists.images.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.artists.images.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ArtistsImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.artists.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ArtistsImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.artists.images.get({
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

export function getV3ArtistsVideosQueryKey(
  options?: Parameters<typeof client.v3.artists.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/artists/videos', keyArgs] as const
}

export function getV3ArtistsVideosQueryOptions(
  options?: Parameters<typeof client.v3.artists.videos.get>[0],
) {
  return {
    queryKey: getV3ArtistsVideosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.artists.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3ArtistsVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.artists.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.artists.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.artists.videos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.artists.videos.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ArtistsVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.artists.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ArtistsVideosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.artists.videos.get({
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

export function getPutV3AssetChangesChangeSetsMutationKey() {
  return ['v3', '/v3/asset-changes/change-sets', 'PUT'] as const
}

export function getPutV3AssetChangesChangeSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['asset-changes']['change-sets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['asset-changes']['change-sets']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v3)['asset-changes']['change-sets']['put']>[0]
      options?: Parameters<(typeof client.v3)['asset-changes']['change-sets']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3AssetChangesChangeSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['asset-changes']['change-sets'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3AssetChangesChangeSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['asset-changes']['change-sets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3)['asset-changes']['change-sets']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.v3)['asset-changes']['change-sets']['put']>[0]
            options?: Parameters<(typeof client.v3)['asset-changes']['change-sets']['put']>[1]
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
  const mutationDefaults = getPutV3AssetChangesChangeSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3AssetChangesChangeSetsChangeSetIdMutationKey() {
  return ['v3', '/v3/asset-changes/change-sets/{change-set-id}', 'DELETE'] as const
}

export function getDeleteV3AssetChangesChangeSetsChangeSetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3)['asset-changes']['change-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v3)['asset-changes']['change-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['asset-changes']['change-sets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v3)['asset-changes']['change-sets']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v3)['asset-changes']['change-sets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3AssetChangesChangeSetsChangeSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['asset-changes']
        ['change-sets'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3AssetChangesChangeSetsChangeSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3)['asset-changes']['change-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v3)['asset-changes']['change-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v3)['asset-changes']['change-sets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v3)['asset-changes']['change-sets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v3)['asset-changes']['change-sets']>['delete']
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
  const mutationDefaults = getDeleteV3AssetChangesChangeSetsChangeSetIdMutationOptions<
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

export function getV3AssetChangesChannelsQueryKey() {
  return ['v3', '/v3/asset-changes/channels'] as const
}

export function getV3AssetChangesChannelsQueryOptions(
  options?: Parameters<(typeof client.v3)['asset-changes']['channels']['get']>[0],
) {
  return {
    queryKey: getV3AssetChangesChannelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3['asset-changes'].channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3AssetChangesChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['asset-changes']['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['asset-changes']['channels']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3)['asset-changes']['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v3)['asset-changes']['channels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3AssetChangesChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['asset-changes']['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3AssetChangesChannelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3['asset-changes'].channels.get({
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

export function getPostV3AssetLicensingAssetIdMutationKey() {
  return ['v3', '/v3/asset-licensing/{assetId}', 'POST'] as const
}

export function getPostV3AssetLicensingAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['asset-licensing']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v3)['asset-licensing']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['asset-licensing']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v3)['asset-licensing']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v3)['asset-licensing']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3AssetLicensingAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['asset-licensing'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV3AssetLicensingAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['asset-licensing']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v3)['asset-licensing']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v3)['asset-licensing']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v3)['asset-licensing']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v3)['asset-licensing']>['post']>[1]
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
  const mutationDefaults = getPostV3AssetLicensingAssetIdMutationOptions<TError, TOnMutateResult>(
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

export function getV3AssetManagementAssetsSendEventsQueryKey(
  options?: Parameters<(typeof client.v3)['asset-management']['assets']['send-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/asset-management/assets/send-events', keyArgs] as const
}

export function getV3AssetManagementAssetsSendEventsQueryOptions(
  options?: Parameters<(typeof client.v3)['asset-management']['assets']['send-events']['get']>[0],
) {
  return {
    queryKey: getV3AssetManagementAssetsSendEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3['asset-management'].assets['send-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3AssetManagementAssetsSendEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['asset-management']['assets']['send-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v3)['asset-management']['assets']['send-events']['get']>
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
              ReturnType<(typeof client.v3)['asset-management']['assets']['send-events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.v3)['asset-management']['assets']['send-events']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3AssetManagementAssetsSendEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['asset-management']['assets']['send-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3AssetManagementAssetsSendEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3['asset-management'].assets['send-events'].get({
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

export function getV3BoardsQueryKey(options?: Parameters<typeof client.v3.boards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/boards', keyArgs] as const
}

export function getV3BoardsQueryOptions(options?: Parameters<typeof client.v3.boards.get>[0]) {
  return {
    queryKey: getV3BoardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Boards<
  TData = Extract<Awaited<ReturnType<typeof client.v3.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.boards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.boards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.boards.get>>, { error: null }>['data'],
          ReturnType<typeof getV3BoardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3BoardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.boards.get({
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

export function getPostV3BoardsMutationKey() {
  return ['v3', '/v3/boards', 'POST'] as const
}

export function getPostV3BoardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.boards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.boards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.boards.post>[0]
      options?: Parameters<typeof client.v3.boards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BoardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.boards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Boards<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.boards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.boards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.boards.post>[0]
            options?: Parameters<typeof client.v3.boards.post>[1]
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
  const mutationDefaults = getPostV3BoardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3BoardsBoardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
) {
  return ['v3', '/v3/boards/{board_id}', toValue(params)] as const
}

export function getV3BoardsBoardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.boards>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BoardsBoardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .boards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3BoardsBoardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.boards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BoardsBoardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.boards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3BoardsBoardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .boards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV3BoardsBoardIdMutationKey() {
  return ['v3', '/v3/boards/{board_id}', 'PUT'] as const
}

export function getPutV3BoardsBoardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.boards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.boards>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.boards>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v3.boards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3BoardsBoardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.boards(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3BoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.boards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.boards>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v3.boards>['put']>[1]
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
  const mutationDefaults = getPutV3BoardsBoardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3BoardsBoardIdMutationKey() {
  return ['v3', '/v3/boards/{board_id}', 'DELETE'] as const
}

export function getDeleteV3BoardsBoardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.boards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.boards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.boards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3BoardsBoardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.boards(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3BoardsBoardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3.boards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.boards>['delete']>[1]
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
  const mutationDefaults = getDeleteV3BoardsBoardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV3BoardsBoardIdAssetsMutationKey() {
  return ['v3', '/v3/boards/{board_id}/assets', 'PUT'] as const
}

export function getPutV3BoardsBoardIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.boards>['assets']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.boards>['assets']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v3.boards>['assets']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3BoardsBoardIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.boards(toValue(params)).assets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3BoardsBoardIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['assets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['assets']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.boards>['assets']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v3.boards>['assets']['put']>[1]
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
  const mutationDefaults = getPutV3BoardsBoardIdAssetsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV3BoardsBoardIdAssetsMutationKey() {
  return ['v3', '/v3/boards/{board_id}/assets', 'DELETE'] as const
}

export function getDeleteV3BoardsBoardIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.boards>['assets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.boards>['assets']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.boards>['assets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3BoardsBoardIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.boards(toValue(params)).assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3BoardsBoardIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['assets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['assets']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3.boards>['assets']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.boards>['assets']['delete']>[1]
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
  const mutationDefaults = getDeleteV3BoardsBoardIdAssetsMutationOptions<TError, TOnMutateResult>(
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

export function getPutV3BoardsBoardIdAssetsAssetIdMutationKey() {
  return ['v3', '/v3/boards/{board_id}/assets/{asset_id}', 'PUT'] as const
}

export function getPutV3BoardsBoardIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.boards>['assets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3BoardsBoardIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .boards(toValue(params))
        .assets(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3BoardsBoardIdAssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.boards>['assets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.boards>['assets']>['put']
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
  const mutationDefaults = getPutV3BoardsBoardIdAssetsAssetIdMutationOptions<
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

export function getDeleteV3BoardsBoardIdAssetsAssetIdMutationKey() {
  return ['v3', '/v3/boards/{board_id}/assets/{asset_id}', 'DELETE'] as const
}

export function getDeleteV3BoardsBoardIdAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.boards>['assets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3BoardsBoardIdAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .boards(toValue(params))
        .assets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3BoardsBoardIdAssetsAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.boards>['assets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['assets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v3.boards>['assets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.boards>['assets']>['delete']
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
  const mutationDefaults = getDeleteV3BoardsBoardIdAssetsAssetIdMutationOptions<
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

export function getV3BoardsBoardIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
) {
  return ['v3', '/v3/boards/{board_id}/comments', toValue(params)] as const
}

export function getV3BoardsBoardIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.boards>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BoardsBoardIdCommentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .boards(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3BoardsBoardIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BoardsBoardIdCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.boards>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3BoardsBoardIdCommentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .boards(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3BoardsBoardIdCommentsMutationKey() {
  return ['v3', '/v3/boards/{board_id}/comments', 'POST'] as const
}

export function getPostV3BoardsBoardIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.boards>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.boards>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.boards>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BoardsBoardIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.boards(toValue(params)).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BoardsBoardIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.boards>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.boards>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.boards>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.boards>['comments']['post']>[1]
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
  const mutationDefaults = getPostV3BoardsBoardIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV3BoardsBoardIdCommentsCommentIdMutationKey() {
  return ['v3', '/v3/boards/{board_id}/comments/{comment_id}', 'DELETE'] as const
}

export function getDeleteV3BoardsBoardIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.boards>['comments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['comments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.boards>['comments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.boards>['comments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3BoardsBoardIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .boards(toValue(params))
        .comments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3BoardsBoardIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.boards>['comments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.boards>['comments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v3.boards>['comments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.boards>['comments']>['delete']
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
  const mutationDefaults = getDeleteV3BoardsBoardIdCommentsCommentIdMutationOptions<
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

export function getV3CollectionsQueryKey() {
  return ['v3', '/v3/collections'] as const
}

export function getV3CollectionsQueryOptions(
  options?: Parameters<typeof client.v3.collections.get>[0],
) {
  return {
    queryKey: getV3CollectionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Collections<
  TData = Extract<Awaited<ReturnType<typeof client.v3.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.collections.get>>, { error: null }>['data'],
          ReturnType<typeof getV3CollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3CollectionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.collections.get({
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

export function getV3CountriesQueryKey() {
  return ['v3', '/v3/countries'] as const
}

export function getV3CountriesQueryOptions(
  options?: Parameters<typeof client.v3.countries.get>[0],
) {
  return {
    queryKey: getV3CountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v3.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getV3CountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3CountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.countries.get({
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

export function getV3CustomersCurrentQueryKey() {
  return ['v3', '/v3/customers/current'] as const
}

export function getV3CustomersCurrentQueryOptions(
  options?: Parameters<typeof client.v3.customers.current.get>[0],
) {
  return {
    queryKey: getV3CustomersCurrentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.customers.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3CustomersCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.customers.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.customers.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.customers.current.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.customers.current.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3CustomersCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.customers.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3CustomersCurrentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.customers.current.get({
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

export function getV3DownloadsQueryKey(options?: Parameters<typeof client.v3.downloads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/downloads', keyArgs] as const
}

export function getV3DownloadsQueryOptions(
  options?: Parameters<typeof client.v3.downloads.get>[0],
) {
  return {
    queryKey: getV3DownloadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.downloads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Downloads<
  TData = Extract<Awaited<ReturnType<typeof client.v3.downloads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.downloads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.downloads.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.downloads.get>>, { error: null }>['data'],
          ReturnType<typeof getV3DownloadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.downloads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3DownloadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.downloads.get({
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

export function getPostV3DownloadsImagesIdMutationKey() {
  return ['v3', '/v3/downloads/images/{id}', 'POST'] as const
}

export function getPostV3DownloadsImagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.downloads.images>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.downloads.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.downloads.images>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.downloads.images>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.downloads.images>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3DownloadsImagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.downloads.images(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3DownloadsImagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.downloads.images>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.downloads.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.downloads.images>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.downloads.images>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.downloads.images>['post']>[1]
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
  const mutationDefaults = getPostV3DownloadsImagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3DownloadsVideosIdMutationKey() {
  return ['v3', '/v3/downloads/videos/{id}', 'POST'] as const
}

export function getPostV3DownloadsVideosIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.downloads.videos>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.downloads.videos>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.downloads.videos>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.downloads.videos>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.downloads.videos>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3DownloadsVideosIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.downloads.videos(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3DownloadsVideosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.downloads.videos>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.downloads.videos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.downloads.videos>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3.downloads.videos>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.downloads.videos>['post']>[1]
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
  const mutationDefaults = getPostV3DownloadsVideosIdMutationOptions<TError, TOnMutateResult>(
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

export function getV3EventsQueryKey(options?: Parameters<typeof client.v3.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/events', keyArgs] as const
}

export function getV3EventsQueryOptions(options?: Parameters<typeof client.v3.events.get>[0]) {
  return {
    queryKey: getV3EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Events<
  TData = Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
          ReturnType<typeof getV3EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.events.get({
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

export function getV3EventsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.events>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.events>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/events/{id}', toValue(params), keyArgs] as const
}

export function getV3EventsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.events>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3EventsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3EventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3EventsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3EventsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ImagesQueryKey(options?: Parameters<typeof client.v3.images.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/images', keyArgs] as const
}

export function getV3ImagesQueryOptions(options?: Parameters<typeof client.v3.images.get>[0]) {
  return {
    queryKey: getV3ImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Images<
  TData = Extract<Awaited<ReturnType<typeof client.v3.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.images.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.images.get>>, { error: null }>['data'],
          ReturnType<typeof getV3ImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.images.get({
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

export function getV3ImagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/images/{id}', toValue(params), keyArgs] as const
}

export function getV3ImagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ImagesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.images>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ImagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ImagesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ImagesIdDownloadhistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.images>['downloadhistory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/images/{id}/downloadhistory', toValue(params), keyArgs] as const
}

export function getV3ImagesIdDownloadhistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.images>['downloadhistory']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ImagesIdDownloadhistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .images(toValue(params))
        .downloadhistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ImagesIdDownloadhistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.images>['downloadhistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.images>['downloadhistory']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.images>['downloadhistory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.images>['downloadhistory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ImagesIdDownloadhistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.images>['downloadhistory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ImagesIdDownloadhistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .images(toValue(params))
          .downloadhistory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ImagesIdSameSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.images>['same-series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/images/{id}/same-series', toValue(params), keyArgs] as const
}

export function getV3ImagesIdSameSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.images>['same-series']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ImagesIdSameSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .images(toValue(params))
        ['same-series'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ImagesIdSameSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.images>['same-series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.images>['same-series']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.images>['same-series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.images>['same-series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ImagesIdSameSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.images>['same-series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ImagesIdSameSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .images(toValue(params))
          ['same-series'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ImagesIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.images>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/images/{id}/similar', toValue(params), keyArgs] as const
}

export function getV3ImagesIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.images>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ImagesIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .images(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3ImagesIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.images>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.images>['similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.images>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.images>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ImagesIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.images>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3ImagesIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .images(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3OrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.orders>[0]>,
) {
  return ['v3', '/v3/orders/{id}', toValue(params)] as const
}

export function getV3OrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3OrdersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3OrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.orders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3OrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3OrdersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3ProductsQueryKey(options?: Parameters<typeof client.v3.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/products', keyArgs] as const
}

export function getV3ProductsQueryOptions(options?: Parameters<typeof client.v3.products.get>[0]) {
  return {
    queryKey: getV3ProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Products<
  TData = Extract<Awaited<ReturnType<typeof client.v3.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.products.get>>, { error: null }>['data'],
          ReturnType<typeof getV3ProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.products.get({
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

export function getV3PurchasedAssetsQueryKey(
  options?: Parameters<(typeof client.v3)['purchased-assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/purchased-assets', keyArgs] as const
}

export function getV3PurchasedAssetsQueryOptions(
  options?: Parameters<(typeof client.v3)['purchased-assets']['get']>[0],
) {
  return {
    queryKey: getV3PurchasedAssetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3['purchased-assets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3PurchasedAssets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['purchased-assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['purchased-assets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3)['purchased-assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v3)['purchased-assets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3PurchasedAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['purchased-assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3PurchasedAssetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3['purchased-assets'].get({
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

export function getPutV3SearchByImageUploadsFileNameMutationKey() {
  return ['v3', '/v3/search/by-image/uploads/{file-name}', 'PUT'] as const
}

export function getPutV3SearchByImageUploadsFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3.search)['by-image']['uploads']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v3.search)['by-image']['uploads']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3.search)['by-image']['uploads']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v3.search)['by-image']['uploads']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v3.search)['by-image']['uploads']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3SearchByImageUploadsFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.search['by-image']
        .uploads(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3SearchByImageUploadsFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v3.search)['by-image']['uploads']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v3.search)['by-image']['uploads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v3.search)['by-image']['uploads']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v3.search)['by-image']['uploads']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v3.search)['by-image']['uploads']>['put']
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
  const mutationDefaults = getPutV3SearchByImageUploadsFileNameMutationOptions<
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

export function getV3SearchEventsQueryKey(
  options?: Parameters<typeof client.v3.search.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/events', keyArgs] as const
}

export function getV3SearchEventsQueryOptions(
  options?: Parameters<typeof client.v3.search.events.get>[0],
) {
  return {
    queryKey: getV3SearchEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.search.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchEvents<
  TData = Extract<Awaited<ReturnType<typeof client.v3.search.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.search.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.search.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.search.events.get>>, { error: null }>['data'],
          ReturnType<typeof getV3SearchEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.search.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SearchEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.search.events.get({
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

export function getV3SearchImagesQueryKey(
  options?: Parameters<typeof client.v3.search.images.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/images', keyArgs] as const
}

export function getV3SearchImagesQueryOptions(
  options?: Parameters<typeof client.v3.search.images.get>[0],
) {
  return {
    queryKey: getV3SearchImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.search.images.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchImages<
  TData = Extract<Awaited<ReturnType<typeof client.v3.search.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.search.images.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.search.images.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.search.images.get>>, { error: null }>['data'],
          ReturnType<typeof getV3SearchImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.search.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SearchImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.search.images.get({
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

export function getV3SearchImagesCreativeQueryKey(
  options?: Parameters<typeof client.v3.search.images.creative.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/images/creative', keyArgs] as const
}

export function getV3SearchImagesCreativeQueryOptions(
  options?: Parameters<typeof client.v3.search.images.creative.get>[0],
) {
  return {
    queryKey: getV3SearchImagesCreativeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.search.images.creative.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchImagesCreative<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.search.images.creative.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.search.images.creative.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.search.images.creative.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.search.images.creative.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SearchImagesCreativeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.search.images.creative.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SearchImagesCreativeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.search.images.creative.get({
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

export function getV3SearchImagesCreativeByImageQueryKey(
  options?: Parameters<(typeof client.v3.search.images.creative)['by-image']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/images/creative/by-image', keyArgs] as const
}

export function getV3SearchImagesCreativeByImageQueryOptions(
  options?: Parameters<(typeof client.v3.search.images.creative)['by-image']['get']>[0],
) {
  return {
    queryKey: getV3SearchImagesCreativeByImageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.search.images.creative['by-image'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchImagesCreativeByImage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3.search.images.creative)['by-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.search.images.creative)['by-image']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3.search.images.creative)['by-image']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v3.search.images.creative)['by-image']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SearchImagesCreativeByImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3.search.images.creative)['by-image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SearchImagesCreativeByImageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.search.images.creative['by-image'].get({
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

export function getV3SearchImagesEditorialQueryKey(
  options?: Parameters<typeof client.v3.search.images.editorial.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/images/editorial', keyArgs] as const
}

export function getV3SearchImagesEditorialQueryOptions(
  options?: Parameters<typeof client.v3.search.images.editorial.get>[0],
) {
  return {
    queryKey: getV3SearchImagesEditorialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.search.images.editorial.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchImagesEditorial<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.search.images.editorial.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.search.images.editorial.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.search.images.editorial.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.search.images.editorial.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SearchImagesEditorialQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.search.images.editorial.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SearchImagesEditorialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.search.images.editorial.get({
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

export function getV3SearchVideosCreativeQueryKey(
  options?: Parameters<typeof client.v3.search.videos.creative.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/videos/creative', keyArgs] as const
}

export function getV3SearchVideosCreativeQueryOptions(
  options?: Parameters<typeof client.v3.search.videos.creative.get>[0],
) {
  return {
    queryKey: getV3SearchVideosCreativeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.search.videos.creative.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchVideosCreative<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.search.videos.creative.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.search.videos.creative.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.search.videos.creative.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.search.videos.creative.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SearchVideosCreativeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.search.videos.creative.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SearchVideosCreativeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.search.videos.creative.get({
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

export function getV3SearchVideosCreativeByImageQueryKey(
  options?: Parameters<(typeof client.v3.search.videos.creative)['by-image']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/videos/creative/by-image', keyArgs] as const
}

export function getV3SearchVideosCreativeByImageQueryOptions(
  options?: Parameters<(typeof client.v3.search.videos.creative)['by-image']['get']>[0],
) {
  return {
    queryKey: getV3SearchVideosCreativeByImageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.search.videos.creative['by-image'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchVideosCreativeByImage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3.search.videos.creative)['by-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.search.videos.creative)['by-image']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3.search.videos.creative)['by-image']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v3.search.videos.creative)['by-image']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SearchVideosCreativeByImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3.search.videos.creative)['by-image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SearchVideosCreativeByImageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.search.videos.creative['by-image'].get({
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

export function getV3SearchVideosEditorialQueryKey(
  options?: Parameters<typeof client.v3.search.videos.editorial.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/videos/editorial', keyArgs] as const
}

export function getV3SearchVideosEditorialQueryOptions(
  options?: Parameters<typeof client.v3.search.videos.editorial.get>[0],
) {
  return {
    queryKey: getV3SearchVideosEditorialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.search.videos.editorial.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchVideosEditorial<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.search.videos.editorial.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.search.videos.editorial.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.search.videos.editorial.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.search.videos.editorial.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SearchVideosEditorialQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.search.videos.editorial.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SearchVideosEditorialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.search.videos.editorial.get({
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

export function getPutV3UsageBatchesIdMutationKey() {
  return ['v3', '/v3/usage-batches/{id}', 'PUT'] as const
}

export function getPutV3UsageBatchesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['usage-batches']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v3)['usage-batches']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3)['usage-batches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v3)['usage-batches']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v3)['usage-batches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3UsageBatchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3['usage-batches'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3UsageBatchesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3)['usage-batches']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v3)['usage-batches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v3)['usage-batches']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v3)['usage-batches']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v3)['usage-batches']>['put']>[1]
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
  const mutationDefaults = getPutV3UsageBatchesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3VideosQueryKey(options?: Parameters<typeof client.v3.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/videos', keyArgs] as const
}

export function getV3VideosQueryOptions(options?: Parameters<typeof client.v3.videos.get>[0]) {
  return {
    queryKey: getV3VideosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Videos<
  TData = Extract<Awaited<ReturnType<typeof client.v3.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.videos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.videos.get>>, { error: null }>['data'],
          ReturnType<typeof getV3VideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3VideosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.videos.get({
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

export function getV3VideosIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.videos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/videos/{id}', toValue(params), keyArgs] as const
}

export function getV3VideosIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.videos>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3VideosIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .videos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3VideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.videos>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.videos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.videos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3VideosIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3VideosIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .videos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3VideosIdDownloadhistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.videos>['downloadhistory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/videos/{id}/downloadhistory', toValue(params), keyArgs] as const
}

export function getV3VideosIdDownloadhistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.videos>['downloadhistory']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3VideosIdDownloadhistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .videos(toValue(params))
        .downloadhistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3VideosIdDownloadhistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.videos>['downloadhistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.videos>['downloadhistory']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.videos>['downloadhistory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.videos>['downloadhistory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3VideosIdDownloadhistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.videos>['downloadhistory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3VideosIdDownloadhistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .videos(toValue(params))
          .downloadhistory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3VideosIdSameSeriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.videos>['same-series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/videos/{id}/same-series', toValue(params), keyArgs] as const
}

export function getV3VideosIdSameSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.videos>['same-series']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3VideosIdSameSeriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .videos(toValue(params))
        ['same-series'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3VideosIdSameSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.videos>['same-series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.videos>['same-series']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.videos>['same-series']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.videos>['same-series']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3VideosIdSameSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.videos>['same-series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3VideosIdSameSeriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .videos(toValue(params))
          ['same-series'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3VideosIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.videos>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/videos/{id}/similar', toValue(params), keyArgs] as const
}

export function getV3VideosIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.videos>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3VideosIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .videos(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3VideosIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.videos>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.videos>['similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.videos>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.videos>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3VideosIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.videos>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3VideosIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .videos(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
