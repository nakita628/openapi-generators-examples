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

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getMarketingCampaigns202609QueryKey(
  options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/campaigns/2026-09', keyArgs] as const
}

export function getMarketingCampaigns202609QueryOptions(
  options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['get']>[0],
) {
  return {
    queryKey: getMarketingCampaigns202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketingCampaigns202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'].get({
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

export function getPostMarketingCampaigns202609MutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09', 'POST'] as const
}

export function getPostMarketingCampaigns202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingCampaigns202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingCampaigns202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[1]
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
  const mutationDefaults = getPostMarketingCampaigns202609MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMarketingCampaigns202609AssetTypesQueryKey() {
  return ['marketing', '/marketing/campaigns/2026-09/asset-types'] as const
}

export function getMarketingCampaigns202609AssetTypesQueryOptions(
  options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>[0],
) {
  return {
    queryKey: getMarketingCampaigns202609AssetTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09']['asset-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609AssetTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>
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
              ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609AssetTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketingCampaigns202609AssetTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09']['asset-types'].get({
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

export function getPostMarketingCampaigns202609BatchArchiveMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/batch/archive', 'POST'] as const
}

export function getPostMarketingCampaigns202609BatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingCampaigns202609BatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'].batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingCampaigns202609BatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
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
  const mutationDefaults = getPostMarketingCampaigns202609BatchArchiveMutationOptions<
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

export function getPostMarketingCampaigns202609BatchCreateMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/batch/create', 'POST'] as const
}

export function getPostMarketingCampaigns202609BatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>[0]
      options?: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingCampaigns202609BatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'].batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingCampaigns202609BatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']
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
  const mutationDefaults = getPostMarketingCampaigns202609BatchCreateMutationOptions<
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

export function getPostMarketingCampaigns202609BatchReadMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/batch/read', 'POST'] as const
}

export function getPostMarketingCampaigns202609BatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>[0]
      options?: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingCampaigns202609BatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'].batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingCampaigns202609BatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']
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
  const mutationDefaults = getPostMarketingCampaigns202609BatchReadMutationOptions<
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

export function getPostMarketingCampaigns202609BatchUpdateMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/batch/update', 'POST'] as const
}

export function getPostMarketingCampaigns202609BatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>[0]
      options?: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingCampaigns202609BatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'].batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingCampaigns202609BatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']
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
  const mutationDefaults = getPostMarketingCampaigns202609BatchUpdateMutationOptions<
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

export function getPostMarketingCampaigns202609CloneMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/clone', 'POST'] as const
}

export function getPostMarketingCampaigns202609CloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[0]
      options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingCampaigns202609CloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'].clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingCampaigns202609Clone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[0]
            options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[1]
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
  const mutationDefaults = getPostMarketingCampaigns202609CloneMutationOptions<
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

export function getMarketingCampaigns202609CloneAssetTypesQueryKey() {
  return ['marketing', '/marketing/campaigns/2026-09/clone/asset-types'] as const
}

export function getMarketingCampaigns202609CloneAssetTypesQueryOptions(
  options?: Parameters<
    (typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']
  >[0],
) {
  return {
    queryKey: getMarketingCampaigns202609CloneAssetTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'].clone['asset-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CloneAssetTypes<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']>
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
              ReturnType<
                (typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CloneAssetTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketingCampaigns202609CloneAssetTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'].clone[
          'asset-types'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketingCampaigns202609CloneCampaignGuidStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']>[0]>,
) {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/clone/{campaignGuid}/status',
    toValue(params),
  ] as const
}

export function getMarketingCampaigns202609CloneCampaignGuidStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getMarketingCampaigns202609CloneCampaignGuidStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09']
        .clone(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CloneCampaignGuidStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CloneCampaignGuidStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMarketingCampaigns202609CloneCampaignGuidStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09']
          .clone(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketingCampaigns202609CampaignGuidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketingCampaigns202609CampaignGuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMarketingCampaigns202609CampaignGuidQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CampaignGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CampaignGuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingCampaigns202609CampaignGuidQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params)).get({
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

export function getDeleteMarketingCampaigns202609CampaignGuidMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}', 'DELETE'] as const
}

export function getDeleteMarketingCampaigns202609CampaignGuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingCampaigns202609CampaignGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingCampaigns202609CampaignGuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']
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
  const mutationDefaults = getDeleteMarketingCampaigns202609CampaignGuidMutationOptions<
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

export function getPatchMarketingCampaigns202609CampaignGuidMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}', 'PATCH'] as const
}

export function getPatchMarketingCampaigns202609CampaignGuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingCampaigns202609CampaignGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingCampaigns202609CampaignGuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']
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
  const mutationDefaults = getPatchMarketingCampaigns202609CampaignGuidMutationOptions<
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

export function getMarketingCampaigns202609CampaignGuidAssetsAssetTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMarketingCampaigns202609CampaignGuidAssetsAssetTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketingCampaigns202609CampaignGuidAssetsAssetTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .assets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CampaignGuidAssetsAssetType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']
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
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CampaignGuidAssetsAssetTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingCampaigns202609CampaignGuidAssetsAssetTypeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
          .assets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdMutationKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
    'PUT',
  ] as const
}

export function getPutMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .assets(toValue(params2))(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
              >['put']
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
    getPutMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdMutationOptions<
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

export function getDeleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdMutationKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
    'DELETE',
  ] as const
}

export function getDeleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .assets(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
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
    getDeleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdMutationOptions<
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

export function getPostMarketingCampaigns202609CampaignGuidBudgetMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}/budget', 'POST'] as const
}

export function getPostMarketingCampaigns202609CampaignGuidBudgetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingCampaigns202609CampaignGuidBudgetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](
        toValue(params),
      ).budget.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingCampaigns202609CampaignGuidBudget<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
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
  const mutationDefaults = getPostMarketingCampaigns202609CampaignGuidBudgetMutationOptions<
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

export function getMarketingCampaigns202609CampaignGuidBudgetTotalsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
) {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/budget/totals',
    toValue(params),
  ] as const
}

export function getMarketingCampaigns202609CampaignGuidBudgetTotalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getMarketingCampaigns202609CampaignGuidBudgetTotalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](
        toValue(params),
      ).budget.totals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CampaignGuidBudgetTotals<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.marketing.campaigns)['2026-09']
                >['budget']['totals']['get']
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
                  (typeof client.marketing.campaigns)['2026-09']
                >['budget']['totals']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CampaignGuidBudgetTotalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMarketingCampaigns202609CampaignGuidBudgetTotalsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](
          toValue(params),
        ).budget.totals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketingCampaigns202609CampaignGuidBudgetBudgetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0]
  >,
) {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMarketingCampaigns202609CampaignGuidBudgetBudgetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketingCampaigns202609CampaignGuidBudgetBudgetIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .budget(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CampaignGuidBudgetBudgetId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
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
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CampaignGuidBudgetBudgetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingCampaigns202609CampaignGuidBudgetBudgetIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
          .budget(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMarketingCampaigns202609CampaignGuidBudgetBudgetIdMutationKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    'PUT',
  ] as const
}

export function getPutMarketingCampaigns202609CampaignGuidBudgetBudgetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMarketingCampaigns202609CampaignGuidBudgetBudgetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .budget(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMarketingCampaigns202609CampaignGuidBudgetBudgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
              >['put']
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
  const mutationDefaults = getPutMarketingCampaigns202609CampaignGuidBudgetBudgetIdMutationOptions<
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

export function getDeleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdMutationKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    'DELETE',
  ] as const
}

export function getDeleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .budget(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingCampaigns202609CampaignGuidBudgetBudgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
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
    getDeleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdMutationOptions<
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

export function getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/reports/contacts/{contactType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .reports.contacts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CampaignGuidReportsContactsContactType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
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
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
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
        getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
          .reports.contacts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketingCampaigns202609CampaignGuidReportsMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/reports/metrics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketingCampaigns202609CampaignGuidReportsMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketingCampaigns202609CampaignGuidReportsMetricsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](
        toValue(params),
      ).reports.metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CampaignGuidReportsMetrics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.marketing.campaigns)['2026-09']
                >['reports']['metrics']['get']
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
                  (typeof client.marketing.campaigns)['2026-09']
                >['reports']['metrics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CampaignGuidReportsMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingCampaigns202609CampaignGuidReportsMetricsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](
          toValue(params),
        ).reports.metrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketingCampaigns202609CampaignGuidReportsRevenueQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/reports/revenue',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketingCampaigns202609CampaignGuidReportsRevenueQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketingCampaigns202609CampaignGuidReportsRevenueQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](
        toValue(params),
      ).reports.revenue.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CampaignGuidReportsRevenue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.marketing.campaigns)['2026-09']
                >['reports']['revenue']['get']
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
                  (typeof client.marketing.campaigns)['2026-09']
                >['reports']['revenue']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CampaignGuidReportsRevenueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingCampaigns202609CampaignGuidReportsRevenueQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](
          toValue(params),
        ).reports.revenue.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMarketingCampaigns202609CampaignGuidSpendMutationKey() {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}/spend', 'POST'] as const
}

export function getPostMarketingCampaigns202609CampaignGuidSpendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingCampaigns202609CampaignGuidSpendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](
        toValue(params),
      ).spend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingCampaigns202609CampaignGuidSpend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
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
  const mutationDefaults = getPostMarketingCampaigns202609CampaignGuidSpendMutationOptions<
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

export function getMarketingCampaigns202609CampaignGuidSpendSpendIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0]
  >,
) {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMarketingCampaigns202609CampaignGuidSpendSpendIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketingCampaigns202609CampaignGuidSpendSpendIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .spend(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingCampaigns202609CampaignGuidSpendSpendId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']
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
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingCampaigns202609CampaignGuidSpendSpendIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingCampaigns202609CampaignGuidSpendSpendIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
          .spend(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMarketingCampaigns202609CampaignGuidSpendSpendIdMutationKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    'PUT',
  ] as const
}

export function getPutMarketingCampaigns202609CampaignGuidSpendSpendIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMarketingCampaigns202609CampaignGuidSpendSpendIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .spend(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMarketingCampaigns202609CampaignGuidSpendSpendId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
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
  const mutationDefaults = getPutMarketingCampaigns202609CampaignGuidSpendSpendIdMutationOptions<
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

export function getDeleteMarketingCampaigns202609CampaignGuidSpendSpendIdMutationKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    'DELETE',
  ] as const
}

export function getDeleteMarketingCampaigns202609CampaignGuidSpendSpendIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingCampaigns202609CampaignGuidSpendSpendIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.campaigns['2026-09'](toValue(params))
        .spend(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingCampaigns202609CampaignGuidSpendSpendId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.campaigns)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']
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
  const mutationDefaults = getDeleteMarketingCampaigns202609CampaignGuidSpendSpendIdMutationOptions<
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
