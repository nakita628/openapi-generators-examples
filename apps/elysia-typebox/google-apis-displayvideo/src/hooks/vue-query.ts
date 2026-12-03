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

export function getDownloadKey() {
  return ['download'] as const
}

export function getMediaKey() {
  return ['media'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getDownloadResourceNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.download>[0]>,
) {
  return ['download', '/download/{resourceName}', toValue(params)] as const
}

export function getDownloadResourceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.download>[0]>,
  options?: Parameters<ReturnType<typeof client.download>['get']>[0],
) {
  return {
    queryKey: computed(() => getDownloadResourceNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .download(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDownloadResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.download>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.download>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.download>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.download>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDownloadResourceNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.download>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDownloadResourceNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .download(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMediaResourceNameMutationKey() {
  return ['media', '/media/{resourceName}', 'POST'] as const
}

export function getPostMediaResourceNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.media>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.media>['post']>[0]
      options?: Parameters<ReturnType<typeof client.media>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMediaResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.media>['post']>[0]
            options?: Parameters<ReturnType<typeof client.media>['post']>[1]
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
  const mutationDefaults = getPostMediaResourceNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AdvertisersQueryKey(
  options?: Parameters<typeof client.v2.advertisers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers', keyArgs] as const
}

export function getV2AdvertisersQueryOptions(
  options?: Parameters<typeof client.v2.advertisers.get>[0],
) {
  return {
    queryKey: getV2AdvertisersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.advertisers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Advertisers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.advertisers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.advertisers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.advertisers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.advertisers.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AdvertisersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.advertisers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AdvertisersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.advertisers.get({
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

export function getPostV2AdvertisersMutationKey() {
  return ['v2', '/v2/advertisers', 'POST'] as const
}

export function getPostV2AdvertisersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.advertisers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.advertisers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.advertisers.post>[0]
      options?: Parameters<typeof client.v2.advertisers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.advertisers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Advertisers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.advertisers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.advertisers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.advertisers.post>[0]
            options?: Parameters<typeof client.v2.advertisers.post>[1]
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
  const mutationDefaults = getPostV2AdvertisersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
) {
  return ['v2', '/v2/advertisers/{advertiserId}', toValue(params)] as const
}

export function getV2AdvertisersAdvertiserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AdvertisersAdvertiserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}', 'DELETE'] as const
}

export function getDeleteV2AdvertisersAdvertiserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AdvertisersAdvertiserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.advertisers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[1]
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
  const mutationDefaults = getDeleteV2AdvertisersAdvertiserIdMutationOptions<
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

export function getPatchV2AdvertisersAdvertiserIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}', 'PATCH'] as const
}

export function getPatchV2AdvertisersAdvertiserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AdvertisersAdvertiserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.advertisers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[1]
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
  const mutationDefaults = getPatchV2AdvertisersAdvertiserIdMutationOptions<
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

export function getPostV2AdvertisersAdvertiserIdAssetsMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/assets', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['assets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[1]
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdAssetsMutationOptions<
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

export function getV2AdvertisersAdvertiserIdCampaignsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdCampaignsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdCampaignsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .campaigns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdCampaignsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .campaigns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdCampaignsMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[1]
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdCampaignsMutationOptions<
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

export function getV2AdvertisersAdvertiserIdCampaignsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/campaigns/{campaignId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AdvertisersAdvertiserIdCampaignsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdCampaignsCampaignIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .campaigns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdCampaignsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdCampaignsCampaignIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .campaigns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdCampaignsCampaignIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns/{campaignId}', 'DELETE'] as const
}

export function getDeleteV2AdvertisersAdvertiserIdCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AdvertisersAdvertiserIdCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .campaigns(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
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
  const mutationDefaults = getDeleteV2AdvertisersAdvertiserIdCampaignsCampaignIdMutationOptions<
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

export function getPatchV2AdvertisersAdvertiserIdCampaignsCampaignIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns/{campaignId}', 'PATCH'] as const
}

export function getPatchV2AdvertisersAdvertiserIdCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AdvertisersAdvertiserIdCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .campaigns(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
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
  const mutationDefaults = getPatchV2AdvertisersAdvertiserIdCampaignsCampaignIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/campaigns/{campaignId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .campaigns(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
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
                    ReturnType<typeof client.v2.advertisers>['campaigns']
                  >['targetingTypes']
                >['assignedTargetingOptions']['get']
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
                    ReturnType<typeof client.v2.advertisers>['campaigns']
                  >['targetingTypes']
                >['assignedTargetingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .campaigns(toValue(params2))
          .targetingTypes(toValue(params3))
          .assignedTargetingOptions.get({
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

export function getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/campaigns/{campaignId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
      >['assignedTargetingOptions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .campaigns(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
          >['assignedTargetingOptions']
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
            ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
          >['assignedTargetingOptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
      >['assignedTargetingOptions']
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
                      ReturnType<typeof client.v2.advertisers>['campaigns']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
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
                      ReturnType<typeof client.v2.advertisers>['campaigns']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
        >['assignedTargetingOptions']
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
        getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .campaigns(toValue(params2))
          .targetingTypes(toValue(params3))
          .assignedTargetingOptions(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdChannelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/channels', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdChannelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdChannelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AdvertisersAdvertiserIdChannelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .channels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdChannelsMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/channels', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[1]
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdChannelsMutationOptions<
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

export function getPatchV2AdvertisersAdvertiserIdChannelsChannelIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/channels/{channelId}', 'PATCH'] as const
}

export function getPatchV2AdvertisersAdvertiserIdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AdvertisersAdvertiserIdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .channels(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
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
  const mutationDefaults = getPatchV2AdvertisersAdvertiserIdChannelsChannelIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdChannelsChannelIdSitesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/channels/{channelId}/sites',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdChannelsChannelIdSitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdChannelsChannelIdSitesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .channels(toValue(params2))
        .sites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdChannelsChannelIdSites<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdChannelsChannelIdSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdChannelsChannelIdSitesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .channels(toValue(params2))
          .sites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/channels/{channelId}/sites/{urlOrAppId}',
    'DELETE',
  ] as const
}

export function getDeleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .channels(toValue(params2))
        .sites(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdMutationOptions<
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

export function getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/channels/{channelId}/sites:bulkEdit',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .channels(toValue(params2))
        ['sites:bulkEdit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEdit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['channels']
                >['sites:bulkEdit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['channels']
              >['sites:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['channels']
              >['sites:bulkEdit']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditMutationOptions<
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

export function getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/channels/{channelId}/sites:replace',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .channels(toValue(params2))
        ['sites:replace'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['channels']
                >['sites:replace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['channels']
              >['sites:replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['channels']
              >['sites:replace']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceMutationOptions<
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

export function getV2AdvertisersAdvertiserIdCreativesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/creatives', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdCreativesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdCreativesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .creatives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdCreatives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdCreativesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdCreativesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .creatives.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdCreativesMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/creatives', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdCreativesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .creatives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[1]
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdCreativesMutationOptions<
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

export function getV2AdvertisersAdvertiserIdCreativesCreativeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0]>,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/creatives/{creativeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AdvertisersAdvertiserIdCreativesCreativeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdCreativesCreativeIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .creatives(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdCreativesCreativeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdCreativesCreativeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdCreativesCreativeIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .creatives(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdCreativesCreativeIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/creatives/{creativeId}', 'DELETE'] as const
}

export function getDeleteV2AdvertisersAdvertiserIdCreativesCreativeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AdvertisersAdvertiserIdCreativesCreativeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .creatives(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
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
  const mutationDefaults = getDeleteV2AdvertisersAdvertiserIdCreativesCreativeIdMutationOptions<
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

export function getPatchV2AdvertisersAdvertiserIdCreativesCreativeIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/creatives/{creativeId}', 'PATCH'] as const
}

export function getPatchV2AdvertisersAdvertiserIdCreativesCreativeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AdvertisersAdvertiserIdCreativesCreativeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .creatives(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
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
  const mutationDefaults = getPatchV2AdvertisersAdvertiserIdCreativesCreativeIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdInsertionOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/insertionOrders', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdInsertionOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdInsertionOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdInsertionOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdInsertionOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdInsertionOrdersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .insertionOrders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdInsertionOrdersMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/insertionOrders', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdInsertionOrdersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdInsertionOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdInsertionOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdInsertionOrdersMutationOptions<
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

export function getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .insertionOrders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
    'DELETE',
  ] as const
}

export function getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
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
  const mutationDefaults =
    getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdMutationOptions<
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

export function getPatchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
    'PATCH',
  ] as const
}

export function getPatchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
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
  const mutationDefaults =
    getPatchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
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
                    ReturnType<typeof client.v2.advertisers>['insertionOrders']
                  >['targetingTypes']
                >['assignedTargetingOptions']['get']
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
                    ReturnType<typeof client.v2.advertisers>['insertionOrders']
                  >['targetingTypes']
                >['assignedTargetingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .insertionOrders(toValue(params2))
          .targetingTypes(toValue(params3))
          .assignedTargetingOptions.get({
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

export function getPostV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['insertionOrders']
            >['targetingTypes']
          >['assignedTargetingOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['insertionOrders']
                  >['targetingTypes']
                >['assignedTargetingOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['insertionOrders']
                >['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['insertionOrders']
                >['targetingTypes']
              >['assignedTargetingOptions']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationOptions<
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

export function getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['insertionOrders']
            >['targetingTypes']
          >['assignedTargetingOptions']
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
              ReturnType<typeof client.v2.advertisers>['insertionOrders']
            >['targetingTypes']
          >['assignedTargetingOptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']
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
                      ReturnType<typeof client.v2.advertisers>['insertionOrders']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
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
                      ReturnType<typeof client.v2.advertisers>['insertionOrders']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']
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
        getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .insertionOrders(toValue(params2))
          .targetingTypes(toValue(params3))
          .assignedTargetingOptions(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    'DELETE',
  ] as const
}

export function getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['insertionOrders']
            >['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['insertionOrders']
              >['targetingTypes']
            >['assignedTargetingOptions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['insertionOrders']
            >['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['insertionOrders']
            >['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .insertionOrders(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['insertionOrders']
            >['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.v2.advertisers>['insertionOrders']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['insertionOrders']
                  >['targetingTypes']
                >['assignedTargetingOptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['insertionOrders']
                  >['targetingTypes']
                >['assignedTargetingOptions']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/invoices', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AdvertisersAdvertiserIdInvoicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .invoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/invoices:lookupInvoiceCurrency',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        ['invoices:lookupInvoiceCurrency'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrency<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          ['invoices:lookupInvoiceCurrency'].get({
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

export function getV2AdvertisersAdvertiserIdLineItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdLineItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdLineItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdLineItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdLineItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdLineItemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .lineItems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdLineItemsMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdLineItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdLineItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[1]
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdLineItemsMutationOptions<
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

export function getV2AdvertisersAdvertiserIdLineItemsLineItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AdvertisersAdvertiserIdLineItemsLineItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdLineItemsLineItemIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdLineItemsLineItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdLineItemsLineItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdLineItemsLineItemIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .lineItems(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}', 'DELETE'] as const
}

export function getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdLineItemsLineItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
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
  const mutationDefaults = getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdMutationOptions<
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

export function getPatchV2AdvertisersAdvertiserIdLineItemsLineItemIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}', 'PATCH'] as const
}

export function getPatchV2AdvertisersAdvertiserIdLineItemsLineItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AdvertisersAdvertiserIdLineItemsLineItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserIdLineItemsLineItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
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
  const mutationDefaults = getPatchV2AdvertisersAdvertiserIdLineItemsLineItemIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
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
                    ReturnType<typeof client.v2.advertisers>['lineItems']
                  >['targetingTypes']
                >['assignedTargetingOptions']['get']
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
                    ReturnType<typeof client.v2.advertisers>['lineItems']
                  >['targetingTypes']
                >['assignedTargetingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .lineItems(toValue(params2))
          .targetingTypes(toValue(params3))
          .assignedTargetingOptions.get({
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

export function getPostV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
          >['assignedTargetingOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['lineItems']
                  >['targetingTypes']
                >['assignedTargetingOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
              >['assignedTargetingOptions']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationOptions<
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

export function getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
          >['assignedTargetingOptions']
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
            ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
          >['assignedTargetingOptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']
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
                      ReturnType<typeof client.v2.advertisers>['lineItems']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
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
                      ReturnType<typeof client.v2.advertisers>['lineItems']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']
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
        getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .lineItems(toValue(params2))
          .targetingTypes(toValue(params3))
          .assignedTargetingOptions(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    'DELETE',
  ] as const
}

export function getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
            >['assignedTargetingOptions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .lineItems(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.v2.advertisers>['lineItems']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['lineItems']
                  >['targetingTypes']
                >['assignedTargetingOptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['lineItems']
                  >['targetingTypes']
                >['assignedTargetingOptions']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems:bulkEditAssignedTargetingOptions',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.advertisers
        >['lineItems:bulkEditAssignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.advertisers
          >['lineItems:bulkEditAssignedTargetingOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v2.advertisers
        >['lineItems:bulkEditAssignedTargetingOptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v2.advertisers
        >['lineItems:bulkEditAssignedTargetingOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        ['lineItems:bulkEditAssignedTargetingOptions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.advertisers
        >['lineItems:bulkEditAssignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v2.advertisers
                >['lineItems:bulkEditAssignedTargetingOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v2.advertisers
              >['lineItems:bulkEditAssignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.advertisers
              >['lineItems:bulkEditAssignedTargetingOptions']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsMutationOptions<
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

export function getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.advertisers>['lineItems:bulkListAssignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems:bulkListAssignedTargetingOptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.advertisers>['lineItems:bulkListAssignedTargetingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        ['lineItems:bulkListAssignedTargetingOptions'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.advertisers
        >['lineItems:bulkListAssignedTargetingOptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.advertisers
        >['lineItems:bulkListAssignedTargetingOptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v2.advertisers
                >['lineItems:bulkListAssignedTargetingOptions']['get']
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
                  typeof client.v2.advertisers
                >['lineItems:bulkListAssignedTargetingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.advertisers>['lineItems:bulkListAssignedTargetingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          ['lineItems:bulkListAssignedTargetingOptions'].get({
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

export function getPostV2AdvertisersAdvertiserIdLineItemsBulkUpdateMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems:bulkUpdate', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdLineItemsBulkUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdLineItemsBulkUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        ['lineItems:bulkUpdate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdLineItemsBulkUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdLineItemsBulkUpdateMutationOptions<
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

export function getPostV2AdvertisersAdvertiserIdLineItemsGenerateDefaultMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems:generateDefault', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdLineItemsGenerateDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdLineItemsGenerateDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        ['lineItems:generateDefault'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdLineItemsGenerateDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdLineItemsGenerateDefaultMutationOptions<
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

export function getV2AdvertisersAdvertiserIdLocationListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/locationLists', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdLocationListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdLocationListsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .locationLists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdLocationLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdLocationListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdLocationListsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .locationLists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdLocationListsMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/locationLists', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdLocationListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdLocationListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .locationLists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdLocationLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['locationLists']['post']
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdLocationListsMutationOptions<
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

export function getPatchV2AdvertisersAdvertiserIdLocationListsLocationListIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/locationLists/{locationListId}', 'PATCH'] as const
}

export function getPatchV2AdvertisersAdvertiserIdLocationListsLocationListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AdvertisersAdvertiserIdLocationListsLocationListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .locationLists(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserIdLocationListsLocationListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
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
  const mutationDefaults =
    getPatchV2AdvertisersAdvertiserIdLocationListsLocationListIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['locationLists']
    >['assignedLocations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['locationLists']
    >['assignedLocations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .locationLists(toValue(params2))
        .assignedLocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['locationLists']
                >['assignedLocations']['get']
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
                  ReturnType<typeof client.v2.advertisers>['locationLists']
                >['assignedLocations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['locationLists']
      >['assignedLocations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .locationLists(toValue(params2))
          .assignedLocations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['locationLists']
          >['assignedLocations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .locationLists(toValue(params2))
        .assignedLocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['locationLists']
                >['assignedLocations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['locationLists']
              >['assignedLocations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['locationLists']
              >['assignedLocations']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsMutationOptions<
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

export function getDeleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations/{assignedLocationId}',
    'DELETE',
  ] as const
}

export function getDeleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['assignedLocations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['assignedLocations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['locationLists']
            >['assignedLocations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['assignedLocations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['assignedLocations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .locationLists(toValue(params2))
        .assignedLocations(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['assignedLocations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['assignedLocations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['locationLists']
                  >['assignedLocations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['locationLists']
                >['assignedLocations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['locationLists']
                >['assignedLocations']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdMutationOptions<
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

export function getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations:bulkEdit',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['locationLists']
          >['assignedLocations:bulkEdit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations:bulkEdit']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations:bulkEdit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .locationLists(toValue(params2))
        ['assignedLocations:bulkEdit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEdit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['locationLists']
        >['assignedLocations:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['locationLists']
                >['assignedLocations:bulkEdit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['locationLists']
              >['assignedLocations:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['locationLists']
              >['assignedLocations:bulkEdit']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditMutationOptions<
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

export function getV2AdvertisersAdvertiserIdManualTriggersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/manualTriggers', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdManualTriggersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdManualTriggersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .manualTriggers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdManualTriggers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdManualTriggersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdManualTriggersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .manualTriggers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AdvertisersAdvertiserIdManualTriggersMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/manualTriggers', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdManualTriggersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdManualTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .manualTriggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdManualTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdManualTriggersMutationOptions<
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

export function getV2AdvertisersAdvertiserIdManualTriggersTriggerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/manualTriggers/{triggerId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AdvertisersAdvertiserIdManualTriggersTriggerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdManualTriggersTriggerIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .manualTriggers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdManualTriggersTriggerId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdManualTriggersTriggerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdManualTriggersTriggerIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .manualTriggers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV2AdvertisersAdvertiserIdManualTriggersTriggerIdMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/manualTriggers/{triggerId}', 'PATCH'] as const
}

export function getPatchV2AdvertisersAdvertiserIdManualTriggersTriggerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2AdvertisersAdvertiserIdManualTriggersTriggerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .manualTriggers(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserIdManualTriggersTriggerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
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
  const mutationDefaults = getPatchV2AdvertisersAdvertiserIdManualTriggersTriggerIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdNegativeKeywordListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdNegativeKeywordListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdNegativeKeywordListsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .negativeKeywordLists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdNegativeKeywordLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdNegativeKeywordListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdNegativeKeywordListsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .negativeKeywordLists.get({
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

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsMutationKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/negativeKeywordLists', 'POST'] as const
}

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AdvertisersAdvertiserIdNegativeKeywordListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .negativeKeywordLists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdNegativeKeywordLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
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
  const mutationDefaults = getPostV2AdvertisersAdvertiserIdNegativeKeywordListsMutationOptions<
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

export function getPatchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}',
    'PATCH',
  ] as const
}

export function getPatchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .negativeKeywordLists(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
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
  const mutationDefaults =
    getPatchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
    >['negativeKeywords']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
    >['negativeKeywords']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .negativeKeywordLists(toValue(params2))
        .negativeKeywords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywords<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
                >['negativeKeywords']['get']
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
                  ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
                >['negativeKeywords']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
      >['negativeKeywords']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .negativeKeywordLists(toValue(params2))
          .negativeKeywords.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords/{keywordValue}',
    'DELETE',
  ] as const
}

export function getDeleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
          >['negativeKeywords']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
      >['negativeKeywords']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
            >['negativeKeywords']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
          >['negativeKeywords']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
          >['negativeKeywords']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .negativeKeywordLists(toValue(params2))
        .negativeKeywords(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
          >['negativeKeywords']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
      >['negativeKeywords']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
                  >['negativeKeywords']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
                >['negativeKeywords']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
                >['negativeKeywords']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueMutationOptions<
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

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords:bulkEdit',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
          >['negativeKeywords:bulkEdit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords:bulkEdit']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords:bulkEdit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .negativeKeywordLists(toValue(params2))
        ['negativeKeywords:bulkEdit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEdit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
                >['negativeKeywords:bulkEdit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
              >['negativeKeywords:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
              >['negativeKeywords:bulkEdit']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditMutationOptions<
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

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords:replace',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords:replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
          >['negativeKeywords:replace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords:replace']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords:replace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .negativeKeywordLists(toValue(params2))
        ['negativeKeywords:replace'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
        >['negativeKeywords:replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
                >['negativeKeywords:replace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
              >['negativeKeywords:replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
              >['negativeKeywords:replace']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceMutationOptions<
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

export function getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .targetingTypes(toValue(params2))
        .assignedTargetingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['targetingTypes']
                >['assignedTargetingOptions']['get']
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
                  ReturnType<typeof client.v2.advertisers>['targetingTypes']
                >['assignedTargetingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .targetingTypes(toValue(params2))
          .assignedTargetingOptions.get({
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

export function getPostV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    'POST',
  ] as const
}

export function getPostV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['targetingTypes']
          >['assignedTargetingOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .targetingTypes(toValue(params2))
        .assignedTargetingOptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['targetingTypes']
                >['assignedTargetingOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['targetingTypes']
              >['assignedTargetingOptions']['post']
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
  const mutationDefaults =
    getPostV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationOptions<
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

export function getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .targetingTypes(toValue(params2))
        .assignedTargetingOptions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['targetingTypes']
          >['assignedTargetingOptions']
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
            ReturnType<typeof client.v2.advertisers>['targetingTypes']
          >['assignedTargetingOptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']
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
                    ReturnType<typeof client.v2.advertisers>['targetingTypes']
                  >['assignedTargetingOptions']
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
                    ReturnType<typeof client.v2.advertisers>['targetingTypes']
                  >['assignedTargetingOptions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']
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
        getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .targetingTypes(toValue(params2))
          .assignedTargetingOptions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    'DELETE',
  ] as const
}

export function getDeleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['targetingTypes']
            >['assignedTargetingOptions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .targetingTypes(toValue(params2))
        .assignedTargetingOptions(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.advertisers>['targetingTypes']
                  >['assignedTargetingOptions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['targetingTypes']
                >['assignedTargetingOptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.advertisers>['targetingTypes']
                >['assignedTargetingOptions']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationOptions<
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

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroupAds',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .youtubeAdGroupAds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdYoutubeAdGroupAds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .youtubeAdGroupAds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroupAds/{youtubeAdGroupAdId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .youtubeAdGroupAds(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .youtubeAdGroupAds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/youtubeAdGroups', toValue(params), keyArgs] as const
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AdvertisersAdvertiserIdYoutubeAdGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .youtubeAdGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdYoutubeAdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdYoutubeAdGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdYoutubeAdGroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .youtubeAdGroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroups/{youtubeAdGroupId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .youtubeAdGroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .youtubeAdGroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroups/{youtubeAdGroupId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .youtubeAdGroups(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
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
                    ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']
                  >['targetingTypes']
                >['assignedTargetingOptions']['get']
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
                    ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']
                  >['targetingTypes']
                >['assignedTargetingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .youtubeAdGroups(toValue(params2))
          .targetingTypes(toValue(params3))
          .assignedTargetingOptions.get({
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

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroups/{youtubeAdGroupId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
      >['assignedTargetingOptions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        .youtubeAdGroups(toValue(params2))
        .targetingTypes(toValue(params3))
        .assignedTargetingOptions(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']
            >['targetingTypes']
          >['assignedTargetingOptions']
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
              ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']
            >['targetingTypes']
          >['assignedTargetingOptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
      >['assignedTargetingOptions']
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
                      ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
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
                      ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']
                    >['targetingTypes']
                  >['assignedTargetingOptions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
        >['assignedTargetingOptions']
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
        getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          .youtubeAdGroups(toValue(params2))
          .targetingTypes(toValue(params3))
          .assignedTargetingOptions(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<
    ReturnType<
      typeof client.v2.advertisers
    >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: Parameters<
    ReturnType<
      typeof client.v2.advertisers
    >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .advertisers(toValue(params))
        ['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.advertisers
        >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.advertisers
        >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.advertisers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v2.advertisers
                >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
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
                  typeof client.v2.advertisers
                >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v2.advertisers
      >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .advertisers(toValue(params))
          ['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions'].get({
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

export function getV2CombinedAudiencesQueryKey(
  options?: Parameters<typeof client.v2.combinedAudiences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/combinedAudiences', keyArgs] as const
}

export function getV2CombinedAudiencesQueryOptions(
  options?: Parameters<typeof client.v2.combinedAudiences.get>[0],
) {
  return {
    queryKey: getV2CombinedAudiencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.combinedAudiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CombinedAudiences<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CombinedAudiencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.combinedAudiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CombinedAudiencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.combinedAudiences.get({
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

export function getV2CombinedAudiencesCombinedAudienceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.combinedAudiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.combinedAudiences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/combinedAudiences/{combinedAudienceId}', toValue(params), keyArgs] as const
}

export function getV2CombinedAudiencesCombinedAudienceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.combinedAudiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.combinedAudiences>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CombinedAudiencesCombinedAudienceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .combinedAudiences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CombinedAudiencesCombinedAudienceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.combinedAudiences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CombinedAudiencesCombinedAudienceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.combinedAudiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CombinedAudiencesCombinedAudienceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .combinedAudiences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomBiddingAlgorithmsQueryKey(
  options?: Parameters<typeof client.v2.customBiddingAlgorithms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customBiddingAlgorithms', keyArgs] as const
}

export function getV2CustomBiddingAlgorithmsQueryOptions(
  options?: Parameters<typeof client.v2.customBiddingAlgorithms.get>[0],
) {
  return {
    queryKey: getV2CustomBiddingAlgorithmsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customBiddingAlgorithms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomBiddingAlgorithms<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomBiddingAlgorithmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customBiddingAlgorithms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CustomBiddingAlgorithmsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customBiddingAlgorithms.get({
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

export function getPostV2CustomBiddingAlgorithmsMutationKey() {
  return ['v2', '/v2/customBiddingAlgorithms', 'POST'] as const
}

export function getPostV2CustomBiddingAlgorithmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.customBiddingAlgorithms.post>[0]
      options?: Parameters<typeof client.v2.customBiddingAlgorithms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomBiddingAlgorithmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customBiddingAlgorithms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomBiddingAlgorithms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.customBiddingAlgorithms.post>[0]
            options?: Parameters<typeof client.v2.customBiddingAlgorithms.post>[1]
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
  const mutationDefaults = getPostV2CustomBiddingAlgorithmsMutationOptions<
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

export function getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customBiddingAlgorithms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdMutationKey() {
  return ['v2', '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}', 'PATCH'] as const
}

export function getPatchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customBiddingAlgorithms(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[1]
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
  const mutationDefaults = getPatchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdMutationOptions<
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

export function getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customBiddingAlgorithms(toValue(params))
        .scripts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(toValue(params))
          .scripts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsMutationKey() {
  return ['v2', '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts', 'POST'] as const
}

export function getPostV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customBiddingAlgorithms(toValue(params))
        .scripts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']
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
  const mutationDefaults =
    getPostV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsMutationOptions<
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

export function getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts/{customBiddingScriptId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customBiddingAlgorithms(toValue(params))
        .scripts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customBiddingAlgorithms>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(toValue(params))
          .scripts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomListsQueryKey(
  options?: Parameters<typeof client.v2.customLists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customLists', keyArgs] as const
}

export function getV2CustomListsQueryOptions(
  options?: Parameters<typeof client.v2.customLists.get>[0],
) {
  return {
    queryKey: getV2CustomListsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customLists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomLists<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customLists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customLists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.customLists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.customLists.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CustomListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customLists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CustomListsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customLists.get({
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

export function getV2CustomListsCustomListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customLists>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customLists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customLists/{customListId}', toValue(params), keyArgs] as const
}

export function getV2CustomListsCustomListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customLists>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customLists>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomListsCustomListIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customLists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CustomListsCustomListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customLists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomListsCustomListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customLists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CustomListsCustomListIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customLists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2FirstAndThirdPartyAudiencesQueryKey(
  options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/firstAndThirdPartyAudiences', keyArgs] as const
}

export function getV2FirstAndThirdPartyAudiencesQueryOptions(
  options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.get>[0],
) {
  return {
    queryKey: getV2FirstAndThirdPartyAudiencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.firstAndThirdPartyAudiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2FirstAndThirdPartyAudiences<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2FirstAndThirdPartyAudiencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2FirstAndThirdPartyAudiencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.firstAndThirdPartyAudiences.get({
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

export function getPostV2FirstAndThirdPartyAudiencesMutationKey() {
  return ['v2', '/v2/firstAndThirdPartyAudiences', 'POST'] as const
}

export function getPostV2FirstAndThirdPartyAudiencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[0]
      options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FirstAndThirdPartyAudiencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.firstAndThirdPartyAudiences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2FirstAndThirdPartyAudiences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[0]
            options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[1]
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
  const mutationDefaults = getPostV2FirstAndThirdPartyAudiencesMutationOptions<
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

export function getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/firstAndThirdPartyAudiences/{firstAndThirdPartyAudienceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .firstAndThirdPartyAudiences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .firstAndThirdPartyAudiences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdMutationKey() {
  return ['v2', '/v2/firstAndThirdPartyAudiences/{firstAndThirdPartyAudienceId}', 'PATCH'] as const
}

export function getPatchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .firstAndThirdPartyAudiences(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']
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
  const mutationDefaults =
    getPatchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdMutationOptions<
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

export function getV2FloodlightGroupsFloodlightGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.floodlightGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.floodlightGroups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/floodlightGroups/{floodlightGroupId}', toValue(params), keyArgs] as const
}

export function getV2FloodlightGroupsFloodlightGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.floodlightGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.floodlightGroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2FloodlightGroupsFloodlightGroupIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .floodlightGroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2FloodlightGroupsFloodlightGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.floodlightGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2FloodlightGroupsFloodlightGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.floodlightGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2FloodlightGroupsFloodlightGroupIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .floodlightGroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2GoogleAudiencesQueryKey(
  options?: Parameters<typeof client.v2.googleAudiences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/googleAudiences', keyArgs] as const
}

export function getV2GoogleAudiencesQueryOptions(
  options?: Parameters<typeof client.v2.googleAudiences.get>[0],
) {
  return {
    queryKey: getV2GoogleAudiencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.googleAudiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2GoogleAudiences<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.googleAudiences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.googleAudiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.googleAudiences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.googleAudiences.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2GoogleAudiencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.googleAudiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2GoogleAudiencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.googleAudiences.get({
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

export function getV2GoogleAudiencesGoogleAudienceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.googleAudiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.googleAudiences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/googleAudiences/{googleAudienceId}', toValue(params), keyArgs] as const
}

export function getV2GoogleAudiencesGoogleAudienceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.googleAudiences>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.googleAudiences>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2GoogleAudiencesGoogleAudienceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .googleAudiences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2GoogleAudiencesGoogleAudienceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.googleAudiences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2GoogleAudiencesGoogleAudienceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.googleAudiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2GoogleAudiencesGoogleAudienceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .googleAudiences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2GuaranteedOrdersQueryKey(
  options?: Parameters<typeof client.v2.guaranteedOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/guaranteedOrders', keyArgs] as const
}

export function getV2GuaranteedOrdersQueryOptions(
  options?: Parameters<typeof client.v2.guaranteedOrders.get>[0],
) {
  return {
    queryKey: getV2GuaranteedOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.guaranteedOrders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2GuaranteedOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2GuaranteedOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.guaranteedOrders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2GuaranteedOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.guaranteedOrders.get({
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

export function getPostV2GuaranteedOrdersMutationKey() {
  return ['v2', '/v2/guaranteedOrders', 'POST'] as const
}

export function getPostV2GuaranteedOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.guaranteedOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.guaranteedOrders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.guaranteedOrders.post>[0]
      options?: Parameters<typeof client.v2.guaranteedOrders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2GuaranteedOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.guaranteedOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2GuaranteedOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.guaranteedOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.guaranteedOrders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.guaranteedOrders.post>[0]
            options?: Parameters<typeof client.v2.guaranteedOrders.post>[1]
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
  const mutationDefaults = getPostV2GuaranteedOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2GuaranteedOrdersGuaranteedOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.guaranteedOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/guaranteedOrders/{guaranteedOrderId}', toValue(params), keyArgs] as const
}

export function getV2GuaranteedOrdersGuaranteedOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.guaranteedOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2GuaranteedOrdersGuaranteedOrderIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .guaranteedOrders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2GuaranteedOrdersGuaranteedOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.guaranteedOrders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2GuaranteedOrdersGuaranteedOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2GuaranteedOrdersGuaranteedOrderIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .guaranteedOrders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV2GuaranteedOrdersGuaranteedOrderIdMutationKey() {
  return ['v2', '/v2/guaranteedOrders/{guaranteedOrderId}', 'PATCH'] as const
}

export function getPatchV2GuaranteedOrdersGuaranteedOrderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.guaranteedOrders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2GuaranteedOrdersGuaranteedOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.guaranteedOrders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2GuaranteedOrdersGuaranteedOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.guaranteedOrders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[1]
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
  const mutationDefaults = getPatchV2GuaranteedOrdersGuaranteedOrderIdMutationOptions<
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

export function getV2InventorySourceGroupsQueryKey(
  options?: Parameters<typeof client.v2.inventorySourceGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventorySourceGroups', keyArgs] as const
}

export function getV2InventorySourceGroupsQueryOptions(
  options?: Parameters<typeof client.v2.inventorySourceGroups.get>[0],
) {
  return {
    queryKey: getV2InventorySourceGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.inventorySourceGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2InventorySourceGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventorySourceGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.inventorySourceGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2InventorySourceGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.inventorySourceGroups.get({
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

export function getPostV2InventorySourceGroupsMutationKey() {
  return ['v2', '/v2/inventorySourceGroups', 'POST'] as const
}

export function getPostV2InventorySourceGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySourceGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.inventorySourceGroups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.inventorySourceGroups.post>[0]
      options?: Parameters<typeof client.v2.inventorySourceGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InventorySourceGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventorySourceGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventorySourceGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySourceGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.inventorySourceGroups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.inventorySourceGroups.post>[0]
            options?: Parameters<typeof client.v2.inventorySourceGroups.post>[1]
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
  const mutationDefaults = getPostV2InventorySourceGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2InventorySourceGroupsInventorySourceGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2InventorySourceGroupsInventorySourceGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2InventorySourceGroupsInventorySourceGroupIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .inventorySourceGroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2InventorySourceGroupsInventorySourceGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventorySourceGroupsInventorySourceGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2InventorySourceGroupsInventorySourceGroupIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .inventorySourceGroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2InventorySourceGroupsInventorySourceGroupIdMutationKey() {
  return ['v2', '/v2/inventorySourceGroups/{inventorySourceGroupId}', 'DELETE'] as const
}

export function getDeleteV2InventorySourceGroupsInventorySourceGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2InventorySourceGroupsInventorySourceGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .inventorySourceGroups(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2InventorySourceGroupsInventorySourceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[1]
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
  const mutationDefaults = getDeleteV2InventorySourceGroupsInventorySourceGroupIdMutationOptions<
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

export function getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .inventorySourceGroups(toValue(params))
        .assignedInventorySources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v2.inventorySourceGroups
                >['assignedInventorySources']['get']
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
                  typeof client.v2.inventorySourceGroups
                >['assignedInventorySources']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .inventorySourceGroups(toValue(params))
          .assignedInventorySources.get({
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

export function getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesMutationKey() {
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources',
    'POST',
  ] as const
}

export function getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .inventorySourceGroups(toValue(params))
        .assignedInventorySources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v2.inventorySourceGroups
                >['assignedInventorySources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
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
  const mutationDefaults =
    getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesMutationOptions<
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

export function getDeleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdMutationKey() {
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources/{assignedInventorySourceId}',
    'DELETE',
  ] as const
}

export function getDeleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .inventorySourceGroups(toValue(params))
        .assignedInventorySources(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdMutationOptions<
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

export function getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditMutationKey() {
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources:bulkEdit',
    'POST',
  ] as const
}

export function getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.inventorySourceGroups
        >['assignedInventorySources:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.inventorySourceGroups
          >['assignedInventorySources:bulkEdit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v2.inventorySourceGroups
        >['assignedInventorySources:bulkEdit']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v2.inventorySourceGroups
        >['assignedInventorySources:bulkEdit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .inventorySourceGroups(toValue(params))
        ['assignedInventorySources:bulkEdit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEdit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.inventorySourceGroups
        >['assignedInventorySources:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySourceGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v2.inventorySourceGroups
                >['assignedInventorySources:bulkEdit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v2.inventorySourceGroups
              >['assignedInventorySources:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.inventorySourceGroups
              >['assignedInventorySources:bulkEdit']['post']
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
  const mutationDefaults =
    getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditMutationOptions<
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

export function getV2InventorySourcesQueryKey(
  options?: Parameters<typeof client.v2.inventorySources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventorySources', keyArgs] as const
}

export function getV2InventorySourcesQueryOptions(
  options?: Parameters<typeof client.v2.inventorySources.get>[0],
) {
  return {
    queryKey: getV2InventorySourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.inventorySources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2InventorySources<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.inventorySources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.inventorySources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.inventorySources.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventorySourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.inventorySources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2InventorySourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.inventorySources.get({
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

export function getPostV2InventorySourcesMutationKey() {
  return ['v2', '/v2/inventorySources', 'POST'] as const
}

export function getPostV2InventorySourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.inventorySources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.inventorySources.post>[0]
      options?: Parameters<typeof client.v2.inventorySources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InventorySourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventorySources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventorySources<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.inventorySources.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.inventorySources.post>[0]
            options?: Parameters<typeof client.v2.inventorySources.post>[1]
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
  const mutationDefaults = getPostV2InventorySourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2InventorySourcesInventorySourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySources>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventorySources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventorySources/{inventorySourceId}', toValue(params), keyArgs] as const
}

export function getV2InventorySourcesInventorySourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySources>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventorySources>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InventorySourcesInventorySourceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .inventorySources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2InventorySourcesInventorySourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventorySourcesInventorySourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventorySources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2InventorySourcesInventorySourceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .inventorySources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV2InventorySourcesInventorySourceIdMutationKey() {
  return ['v2', '/v2/inventorySources/{inventorySourceId}', 'PATCH'] as const
}

export function getPatchV2InventorySourcesInventorySourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2InventorySourcesInventorySourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventorySources(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2InventorySourcesInventorySourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventorySources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[1]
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
  const mutationDefaults = getPatchV2InventorySourcesInventorySourceIdMutationOptions<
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

export function getV2PartnersQueryKey(options?: Parameters<typeof client.v2.partners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/partners', keyArgs] as const
}

export function getV2PartnersQueryOptions(options?: Parameters<typeof client.v2.partners.get>[0]) {
  return {
    queryKey: getV2PartnersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.partners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Partners<
  TData = Extract<Awaited<ReturnType<typeof client.v2.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.partners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.partners.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.partners.get>>, { error: null }>['data'],
          ReturnType<typeof getV2PartnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.partners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PartnersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.partners.get({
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

export function getV2PartnersPartnerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
) {
  return ['v2', '/v2/partners/{partnerId}', toValue(params)] as const
}

export function getV2PartnersPartnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.partners>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PartnersPartnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PartnersPartnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PartnersPartnerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.partners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PartnersPartnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .partners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2PartnersPartnerIdChannelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/partners/{partnerId}/channels', toValue(params), keyArgs] as const
}

export function getV2PartnersPartnerIdChannelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PartnersPartnerIdChannelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PartnersPartnerIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PartnersPartnerIdChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2PartnersPartnerIdChannelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .partners(toValue(params))
          .channels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2PartnersPartnerIdChannelsMutationKey() {
  return ['v2', '/v2/partners/{partnerId}/channels', 'POST'] as const
}

export function getPostV2PartnersPartnerIdChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PartnersPartnerIdChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.partners(toValue(params)).channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PartnersPartnerIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[1]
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
  const mutationDefaults = getPostV2PartnersPartnerIdChannelsMutationOptions<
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

export function getPatchV2PartnersPartnerIdChannelsChannelIdMutationKey() {
  return ['v2', '/v2/partners/{partnerId}/channels/{channelId}', 'PATCH'] as const
}

export function getPatchV2PartnersPartnerIdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2PartnersPartnerIdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .channels(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2PartnersPartnerIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']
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
  const mutationDefaults = getPatchV2PartnersPartnerIdChannelsChannelIdMutationOptions<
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

export function getV2PartnersPartnerIdChannelsChannelIdSitesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/partners/{partnerId}/channels/{channelId}/sites',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2PartnersPartnerIdChannelsChannelIdSitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PartnersPartnerIdChannelsChannelIdSitesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .channels(toValue(params2))
        .sites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PartnersPartnerIdChannelsChannelIdSites<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PartnersPartnerIdChannelsChannelIdSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PartnersPartnerIdChannelsChannelIdSitesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .partners(toValue(params))
          .channels(toValue(params2))
          .sites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdMutationKey() {
  return [
    'v2',
    '/v2/partners/{partnerId}/channels/{channelId}/sites/{urlOrAppId}',
    'DELETE',
  ] as const
}

export function getDeleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .channels(toValue(params2))
        .sites(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdMutationOptions<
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

export function getPostV2PartnersPartnerIdChannelsChannelIdSitesBulkEditMutationKey() {
  return ['v2', '/v2/partners/{partnerId}/channels/{channelId}/sites:bulkEdit', 'POST'] as const
}

export function getPostV2PartnersPartnerIdChannelsChannelIdSitesBulkEditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PartnersPartnerIdChannelsChannelIdSitesBulkEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .channels(toValue(params2))
        ['sites:bulkEdit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PartnersPartnerIdChannelsChannelIdSitesBulkEdit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.partners>['channels']
                >['sites:bulkEdit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.partners>['channels']
              >['sites:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.partners>['channels']
              >['sites:bulkEdit']['post']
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
  const mutationDefaults = getPostV2PartnersPartnerIdChannelsChannelIdSitesBulkEditMutationOptions<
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

export function getPostV2PartnersPartnerIdChannelsChannelIdSitesReplaceMutationKey() {
  return ['v2', '/v2/partners/{partnerId}/channels/{channelId}/sites:replace', 'POST'] as const
}

export function getPostV2PartnersPartnerIdChannelsChannelIdSitesReplaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PartnersPartnerIdChannelsChannelIdSitesReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .channels(toValue(params2))
        ['sites:replace'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PartnersPartnerIdChannelsChannelIdSitesReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.partners>['channels']
                >['sites:replace']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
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
  const mutationDefaults = getPostV2PartnersPartnerIdChannelsChannelIdSitesReplaceMutationOptions<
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

export function getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.partners>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.partners>['targetingTypes']
    >['assignedTargetingOptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .targetingTypes(toValue(params2))
        .assignedTargetingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.partners>['targetingTypes']
                >['assignedTargetingOptions']['get']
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
                  ReturnType<typeof client.v2.partners>['targetingTypes']
                >['assignedTargetingOptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .partners(toValue(params))
          .targetingTypes(toValue(params2))
          .assignedTargetingOptions.get({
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

export function getPostV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationKey() {
  return [
    'v2',
    '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    'POST',
  ] as const
}

export function getPostV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.partners>['targetingTypes']
          >['assignedTargetingOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .targetingTypes(toValue(params2))
        .assignedTargetingOptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.partners>['targetingTypes']
                >['assignedTargetingOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.partners>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.partners>['targetingTypes']
              >['assignedTargetingOptions']['post']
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
  const mutationDefaults =
    getPostV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsMutationOptions<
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

export function getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .targetingTypes(toValue(params2))
        .assignedTargetingOptions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.partners>['targetingTypes']
          >['assignedTargetingOptions']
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
            ReturnType<typeof client.v2.partners>['targetingTypes']
          >['assignedTargetingOptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']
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
                    ReturnType<typeof client.v2.partners>['targetingTypes']
                  >['assignedTargetingOptions']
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
                    ReturnType<typeof client.v2.partners>['targetingTypes']
                  >['assignedTargetingOptions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']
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
        getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .partners(toValue(params))
          .targetingTypes(toValue(params2))
          .assignedTargetingOptions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationKey() {
  return [
    'v2',
    '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    'DELETE',
  ] as const
}

export function getDeleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.partners>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.partners>['targetingTypes']
            >['assignedTargetingOptions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.partners>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.partners>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .partners(toValue(params))
        .targetingTypes(toValue(params2))
        .assignedTargetingOptions(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.partners>['targetingTypes']
          >['assignedTargetingOptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.partners>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.partners>['targetingTypes']
                  >['assignedTargetingOptions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.partners>['targetingTypes']
                >['assignedTargetingOptions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.partners>['targetingTypes']
                >['assignedTargetingOptions']
              >['delete']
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
  const mutationDefaults =
    getDeleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdMutationOptions<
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

export function getPostV2SdfdownloadtasksMutationKey() {
  return ['v2', '/v2/sdfdownloadtasks', 'POST'] as const
}

export function getPostV2SdfdownloadtasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sdfdownloadtasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sdfdownloadtasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.sdfdownloadtasks.post>[0]
      options?: Parameters<typeof client.v2.sdfdownloadtasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SdfdownloadtasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sdfdownloadtasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Sdfdownloadtasks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sdfdownloadtasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.sdfdownloadtasks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.sdfdownloadtasks.post>[0]
            options?: Parameters<typeof client.v2.sdfdownloadtasks.post>[1]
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
  const mutationDefaults = getPostV2SdfdownloadtasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TargetingTypesTargetingTypeTargetingOptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.targetingTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/targetingTypes/{targetingType}/targetingOptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2TargetingTypesTargetingTypeTargetingOptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.targetingTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2TargetingTypesTargetingTypeTargetingOptionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .targetingTypes(toValue(params))
        .targetingOptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TargetingTypesTargetingTypeTargetingOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.targetingTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TargetingTypesTargetingTypeTargetingOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2TargetingTypesTargetingTypeTargetingOptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .targetingTypes(toValue(params))
          .targetingOptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.targetingTypes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/targetingTypes/{targetingType}/targetingOptions/{targetingOptionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.targetingTypes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .targetingTypes(toValue(params))
        .targetingOptions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.targetingTypes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .targetingTypes(toValue(params))
          .targetingOptions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2TargetingTypesTargetingTypeTargetingOptionsSearchMutationKey() {
  return ['v2', '/v2/targetingTypes/{targetingType}/targetingOptions:search', 'POST'] as const
}

export function getPostV2TargetingTypesTargetingTypeTargetingOptionsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.targetingTypes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TargetingTypesTargetingTypeTargetingOptionsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .targetingTypes(toValue(params))
        ['targetingOptions:search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TargetingTypesTargetingTypeTargetingOptionsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.targetingTypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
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
  const mutationDefaults =
    getPostV2TargetingTypesTargetingTypeTargetingOptionsSearchMutationOptions<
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

export function getV2UsersQueryKey(options?: Parameters<typeof client.v2.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/users', keyArgs] as const
}

export function getV2UsersQueryOptions(options?: Parameters<typeof client.v2.users.get>[0]) {
  return {
    queryKey: getV2UsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Users<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
          ReturnType<typeof getV2UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2UsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.users.get({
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

export function getPostV2UsersMutationKey() {
  return ['v2', '/v2/users', 'POST'] as const
}

export function getPostV2UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.users.post>[0]
      options?: Parameters<typeof client.v2.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.users.post>[0]
            options?: Parameters<typeof client.v2.users.post>[1]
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
  const mutationDefaults = getPostV2UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>,
) {
  return ['v2', '/v2/users/{userId}', toValue(params)] as const
}

export function getV2UsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2UsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2UsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2UsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2UsersUserIdMutationKey() {
  return ['v2', '/v2/users/{userId}', 'DELETE'] as const
}

export function getDeleteV2UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.users>['delete']>[1]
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
  const mutationDefaults = getDeleteV2UsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2UsersUserIdMutationKey() {
  return ['v2', '/v2/users/{userId}', 'PATCH'] as const
}

export function getPatchV2UsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.users>['patch']>[1]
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
  const mutationDefaults = getPatchV2UsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2NameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>) {
  return ['v2', '/v2/{name}', toValue(params)] as const
}

export function getV2NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
