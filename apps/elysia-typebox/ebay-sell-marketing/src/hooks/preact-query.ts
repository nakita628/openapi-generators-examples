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

export function getAdCampaignKey() {
  return ['ad_campaign'] as const
}

export function getAdReportKey() {
  return ['ad_report'] as const
}

export function getAdReportMetadataKey() {
  return ['ad_report_metadata'] as const
}

export function getAdReportTaskKey() {
  return ['ad_report_task'] as const
}

export function getBulkCreateNegativeKeywordKey() {
  return ['bulk_create_negative_keyword'] as const
}

export function getBulkUpdateNegativeKeywordKey() {
  return ['bulk_update_negative_keyword'] as const
}

export function getItemPriceMarkdownKey() {
  return ['item_price_markdown'] as const
}

export function getItemPromotionKey() {
  return ['item_promotion'] as const
}

export function getNegativeKeywordKey() {
  return ['negative_keyword'] as const
}

export function getPromotionKey() {
  return ['promotion'] as const
}

export function getPromotionReportKey() {
  return ['promotion_report'] as const
}

export function getPromotionSummaryReportKey() {
  return ['promotion_summary_report'] as const
}

export function getAdCampaignQueryKey(options?: Parameters<typeof client.ad_campaign.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign', keyArgs] as const
}

export function getAdCampaignQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.get>>['error'], null>,
>(options?: Parameters<typeof client.ad_campaign.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignQueryKey>
  >({
    queryKey: getAdCampaignQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ad_campaign.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaign<
  TData = Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_campaign.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdCampaignQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdCampaign<
  TData = Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_campaign.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdCampaignQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdCampaignMutationKey() {
  return ['ad_campaign', '/ad_campaign', 'POST'] as const
}

export function getPostAdCampaignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ad_campaign.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ad_campaign.post>[0]
      options?: Parameters<typeof client.ad_campaign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ad_campaign.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ad_campaign.post>[0]
          options?: Parameters<typeof client.ad_campaign.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdCampaignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdCampaignFindCampaignByAdReferenceQueryKey(
  options?: Parameters<typeof client.ad_campaign.find_campaign_by_ad_reference.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/find_campaign_by_ad_reference', keyArgs] as const
}

export function getAdCampaignFindCampaignByAdReferenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.ad_campaign.find_campaign_by_ad_reference.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignFindCampaignByAdReferenceQueryKey>
  >({
    queryKey: getAdCampaignFindCampaignByAdReferenceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ad_campaign.find_campaign_by_ad_reference.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignFindCampaignByAdReference<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignFindCampaignByAdReferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_campaign.find_campaign_by_ad_reference.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignFindCampaignByAdReferenceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignFindCampaignByAdReference<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignFindCampaignByAdReferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_campaign.find_campaign_by_ad_reference.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignFindCampaignByAdReferenceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdCampaignGetCampaignByNameQueryKey(
  options: Parameters<typeof client.ad_campaign.get_campaign_by_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/get_campaign_by_name', keyArgs] as const
}

export function getAdCampaignGetCampaignByNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.ad_campaign.get_campaign_by_name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignGetCampaignByNameQueryKey>
  >({
    queryKey: getAdCampaignGetCampaignByNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ad_campaign.get_campaign_by_name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignGetCampaignByName<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignGetCampaignByNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ad_campaign.get_campaign_by_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdCampaignGetCampaignByNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignGetCampaignByName<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignGetCampaignByNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ad_campaign.get_campaign_by_name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdCampaignGetCampaignByNameQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdCampaignCampaignIdQueryKey(params: Parameters<typeof client.ad_campaign>[0]) {
  return ['ad_campaign', '/ad_campaign/{campaign_id}', params] as const
}

export function getAdCampaignCampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdCampaignCampaignIdMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}', 'DELETE'] as const
}

export function getDeleteAdCampaignCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdCampaignCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdCampaignCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdCampaignCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getAdCampaignCampaignIdAdQueryKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad', params, keyArgs] as const
}

export function getAdCampaignCampaignIdAdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdAdQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdAdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .ad.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignIdAd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdAdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignCampaignIdAdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignIdAd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdAdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdAdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdCampaignCampaignIdAdMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad', 'POST'] as const
}

export function getPostAdCampaignCampaignIdAdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdAdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).ad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdAd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdCampaignCampaignIdAdMutationOptions<TError, TOnMutateResult>(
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

export function getAdCampaignCampaignIdAdAdIdQueryKey(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
) {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad/{ad_id}', params, params2] as const
}

export function getAdCampaignCampaignIdAdAdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdAdAdIdQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdAdAdIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .ad(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignIdAdAdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdAdAdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignCampaignIdAdAdIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignIdAdAdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdAdAdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdAdAdIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdCampaignCampaignIdAdAdIdMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad/{ad_id}', 'DELETE'] as const
}

export function getDeleteAdCampaignCampaignIdAdAdIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdCampaignCampaignIdAdAdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).ad(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdCampaignCampaignIdAdAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdCampaignCampaignIdAdAdIdMutationOptions<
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

export function getPostAdCampaignCampaignIdAdAdIdUpdateBidMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad/{ad_id}/update_bid', 'POST'] as const
}

export function getPostAdCampaignCampaignIdAdAdIdUpdateBidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdAdAdIdUpdateBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .ad(params2)
        .update_bid.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdAdAdIdUpdateBid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdAdAdIdUpdateBidMutationOptions<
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

export function getAdCampaignCampaignIdAdGroupQueryKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad_group', params, keyArgs] as const
}

export function getAdCampaignCampaignIdAdGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdAdGroupQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdAdGroupQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .ad_group.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignIdAdGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdAdGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignCampaignIdAdGroupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignIdAdGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdAdGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdAdGroupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdCampaignCampaignIdAdGroupMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad_group', 'POST'] as const
}

export function getPostAdCampaignCampaignIdAdGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdAdGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).ad_group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdAdGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdCampaignCampaignIdAdGroupMutationOptions<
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

export function getAdCampaignCampaignIdAdGroupAdGroupIdQueryKey(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
) {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}',
    params,
    params2,
  ] as const
}

export function getAdCampaignCampaignIdAdGroupAdGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdAdGroupAdGroupIdQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdAdGroupAdGroupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .ad_group(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignIdAdGroupAdGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdAdGroupAdGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignCampaignIdAdGroupAdGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignIdAdGroupAdGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdAdGroupAdGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdAdGroupAdGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdCampaignCampaignIdAdGroupAdGroupIdMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}', 'PUT'] as const
}

export function getPutAdCampaignCampaignIdAdGroupAdGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdCampaignCampaignIdAdGroupAdGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).ad_group(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdCampaignCampaignIdAdGroupAdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']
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
  const mutationDefaults = getPutAdCampaignCampaignIdAdGroupAdGroupIdMutationOptions<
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

export function getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_bids',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .ad_group(params2)
        .suggest_bids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBids<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsMutationOptions<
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

export function getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_keywords',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .ad_group(params2)
        .suggest_keywords.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.ad_campaign>['ad_group']
              >['suggest_keywords']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['ad_group']
            >['suggest_keywords']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['ad_group']
            >['suggest_keywords']['post']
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
    getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_create_ads_by_inventory_reference',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_create_ads_by_inventory_reference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkCreateAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.ad_campaign
              >['bulk_create_ads_by_inventory_reference']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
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
    getPostAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkCreateAdsByListingIdMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_create_ads_by_listing_id',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdBulkCreateAdsByListingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkCreateAdsByListingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_create_ads_by_listing_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkCreateAdsByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdBulkCreateAdsByListingIdMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkCreateKeywordMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/bulk_create_keyword', 'POST'] as const
}

export function getPostAdCampaignCampaignIdBulkCreateKeywordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkCreateKeywordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_create_keyword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkCreateKeyword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdBulkCreateKeywordMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_delete_ads_by_inventory_reference',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_delete_ads_by_inventory_reference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkDeleteAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.ad_campaign
              >['bulk_delete_ads_by_inventory_reference']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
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
    getPostAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkDeleteAdsByListingIdMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_delete_ads_by_listing_id',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdBulkDeleteAdsByListingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkDeleteAdsByListingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_delete_ads_by_listing_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkDeleteAdsByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdBulkDeleteAdsByListingIdMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_inventory_reference',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_inventory_reference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.ad_campaign
          >['bulk_update_ads_bid_by_inventory_reference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_inventory_reference']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_inventory_reference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_update_ads_bid_by_inventory_reference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_inventory_reference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.ad_campaign
              >['bulk_update_ads_bid_by_inventory_reference']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.ad_campaign
            >['bulk_update_ads_bid_by_inventory_reference']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.ad_campaign
            >['bulk_update_ads_bid_by_inventory_reference']['post']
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
    getPostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkUpdateAdsBidByListingIdMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_listing_id',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdBulkUpdateAdsBidByListingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkUpdateAdsBidByListingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_update_ads_bid_by_listing_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkUpdateAdsBidByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdBulkUpdateAdsBidByListingIdMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkUpdateAdsStatusMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/bulk_update_ads_status', 'POST'] as const
}

export function getPostAdCampaignCampaignIdBulkUpdateAdsStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkUpdateAdsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_update_ads_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkUpdateAdsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdBulkUpdateAdsStatusMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_update_ads_status_by_listing_id',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_update_ads_status_by_listing_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkUpdateAdsStatusByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdMutationOptions<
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

export function getPostAdCampaignCampaignIdBulkUpdateKeywordMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/bulk_update_keyword', 'POST'] as const
}

export function getPostAdCampaignCampaignIdBulkUpdateKeywordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdBulkUpdateKeywordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .bulk_update_keyword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdBulkUpdateKeyword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdBulkUpdateKeywordMutationOptions<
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

export function getPostAdCampaignCampaignIdCloneMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/clone', 'POST'] as const
}

export function getPostAdCampaignCampaignIdCloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['clone']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdCampaignCampaignIdCloneMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdCampaignCampaignIdCreateAdsByInventoryReferenceMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/create_ads_by_inventory_reference',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdCreateAdsByInventoryReferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdCreateAdsByInventoryReferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .create_ads_by_inventory_reference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdCreateAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdCreateAdsByInventoryReferenceMutationOptions<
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

export function getPostAdCampaignCampaignIdDeleteAdsByInventoryReferenceMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/delete_ads_by_inventory_reference',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdDeleteAdsByInventoryReferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdDeleteAdsByInventoryReferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .delete_ads_by_inventory_reference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdDeleteAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdDeleteAdsByInventoryReferenceMutationOptions<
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

export function getPostAdCampaignCampaignIdEndMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/end', 'POST'] as const
}

export function getPostAdCampaignCampaignIdEndMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['end']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['end']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdEndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).end.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdEnd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['end']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['end']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdCampaignCampaignIdEndMutationOptions<TError, TOnMutateResult>(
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

export function getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options: Parameters<
    ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/get_ads_by_inventory_reference',
    params,
    keyArgs,
  ] as const
}

export function getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options: Parameters<
    ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .get_ads_by_inventory_reference.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignIdGetAdsByInventoryReference<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignIdGetAdsByInventoryReference<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdCampaignCampaignIdKeywordQueryKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/{campaign_id}/keyword', params, keyArgs] as const
}

export function getAdCampaignCampaignIdKeywordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdKeywordQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdKeywordQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .keyword.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignIdKeyword<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignCampaignIdKeywordQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignIdKeyword<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdKeywordQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdCampaignCampaignIdKeywordMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/keyword', 'POST'] as const
}

export function getPostAdCampaignCampaignIdKeywordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdKeywordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).keyword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdKeyword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdCampaignCampaignIdKeywordMutationOptions<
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

export function getAdCampaignCampaignIdKeywordKeywordIdQueryKey(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
) {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/keyword/{keyword_id}',
    params,
    params2,
  ] as const
}

export function getAdCampaignCampaignIdKeywordKeywordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdKeywordKeywordIdQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdKeywordKeywordIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .keyword(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignIdKeywordKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdKeywordKeywordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignCampaignIdKeywordKeywordIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignIdKeywordKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdKeywordKeywordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdKeywordKeywordIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdCampaignCampaignIdKeywordKeywordIdMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/keyword/{keyword_id}', 'PUT'] as const
}

export function getPutAdCampaignCampaignIdKeywordKeywordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdCampaignCampaignIdKeywordKeywordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).keyword(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdCampaignCampaignIdKeywordKeywordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']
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
  const mutationDefaults = getPutAdCampaignCampaignIdKeywordKeywordIdMutationOptions<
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

export function getPostAdCampaignCampaignIdPauseMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/pause', 'POST'] as const
}

export function getPostAdCampaignCampaignIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['pause']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdCampaignCampaignIdPauseMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdCampaignCampaignIdResumeMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/resume', 'POST'] as const
}

export function getPostAdCampaignCampaignIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_campaign(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['resume']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdCampaignCampaignIdResumeMutationOptions<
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

export function getAdCampaignCampaignIdSuggestItemsQueryKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/{campaign_id}/suggest_items', params, keyArgs] as const
}

export function getAdCampaignCampaignIdSuggestItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdCampaignCampaignIdSuggestItemsQueryKey>
  >({
    queryKey: getAdCampaignCampaignIdSuggestItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .suggest_items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdCampaignCampaignIdSuggestItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdSuggestItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdCampaignCampaignIdSuggestItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdCampaignCampaignIdSuggestItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignCampaignIdSuggestItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdCampaignCampaignIdSuggestItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdCampaignCampaignIdUpdateAdRateStrategyMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/update_ad_rate_strategy', 'POST'] as const
}

export function getPostAdCampaignCampaignIdUpdateAdRateStrategyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdUpdateAdRateStrategyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .update_ad_rate_strategy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdUpdateAdRateStrategy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdUpdateAdRateStrategyMutationOptions<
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

export function getPostAdCampaignCampaignIdUpdateCampaignBudgetMutationKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/update_campaign_budget', 'POST'] as const
}

export function getPostAdCampaignCampaignIdUpdateCampaignBudgetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdUpdateCampaignBudgetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .update_campaign_budget.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdUpdateCampaignBudget<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdUpdateCampaignBudgetMutationOptions<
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

export function getPostAdCampaignCampaignIdUpdateCampaignIdentificationMutationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/update_campaign_identification',
    'POST',
  ] as const
}

export function getPostAdCampaignCampaignIdUpdateCampaignIdentificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_campaign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdCampaignCampaignIdUpdateCampaignIdentificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_campaign(params)
        .update_campaign_identification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdCampaignCampaignIdUpdateCampaignIdentification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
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
  const mutationDefaults = getPostAdCampaignCampaignIdUpdateCampaignIdentificationMutationOptions<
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

export function getAdReportReportIdQueryKey(params: Parameters<typeof client.ad_report>[0]) {
  return ['ad_report', '/ad_report/{report_id}', params] as const
}

export function getAdReportReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ad_report>[0],
  options?: Parameters<ReturnType<typeof client.ad_report>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdReportReportIdQueryKey>
  >({
    queryKey: getAdReportReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_report(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdReportReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ad_report>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_report>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdReportReportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdReportReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ad_report>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_report>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdReportReportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdReportMetadataQueryKey() {
  return ['ad_report_metadata', '/ad_report_metadata'] as const
}

export function getAdReportMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_report_metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.ad_report_metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ad_report_metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdReportMetadataQueryKey>
  >({
    queryKey: getAdReportMetadataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ad_report_metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdReportMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_report_metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_report_metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_report_metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdReportMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdReportMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_report_metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_report_metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_report_metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdReportMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdReportMetadataReportTypeQueryKey(
  params: Parameters<typeof client.ad_report_metadata>[0],
) {
  return ['ad_report_metadata', '/ad_report_metadata/{report_type}', params] as const
}

export function getAdReportMetadataReportTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_metadata>[0],
  options?: Parameters<ReturnType<typeof client.ad_report_metadata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdReportMetadataReportTypeQueryKey>
  >({
    queryKey: getAdReportMetadataReportTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_report_metadata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdReportMetadataReportType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_metadata>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportMetadataReportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_report_metadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdReportMetadataReportTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdReportMetadataReportType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_metadata>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportMetadataReportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_report_metadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdReportMetadataReportTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdReportTaskQueryKey(options?: Parameters<typeof client.ad_report_task.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_report_task', '/ad_report_task', keyArgs] as const
}

export function getAdReportTaskQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.get>>['error'], null>,
>(options?: Parameters<typeof client.ad_report_task.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdReportTaskQueryKey>
  >({
    queryKey: getAdReportTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ad_report_task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdReportTask<
  TData = Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_report_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdReportTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdReportTask<
  TData = Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_report_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdReportTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdReportTaskMutationKey() {
  return ['ad_report_task', '/ad_report_task', 'POST'] as const
}

export function getPostAdReportTaskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ad_report_task.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ad_report_task.post>[0]
      options?: Parameters<typeof client.ad_report_task.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdReportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_report_task.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdReportTask<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ad_report_task.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ad_report_task.post>[0]
          options?: Parameters<typeof client.ad_report_task.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdReportTaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdReportTaskReportTaskIdQueryKey(
  params: Parameters<typeof client.ad_report_task>[0],
) {
  return ['ad_report_task', '/ad_report_task/{report_task_id}', params] as const
}

export function getAdReportTaskReportTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_task>[0],
  options?: Parameters<ReturnType<typeof client.ad_report_task>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdReportTaskReportTaskIdQueryKey>
  >({
    queryKey: getAdReportTaskReportTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_report_task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdReportTaskReportTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportTaskReportTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_report_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdReportTaskReportTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdReportTaskReportTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportTaskReportTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_report_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdReportTaskReportTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdReportTaskReportTaskIdMutationKey() {
  return ['ad_report_task', '/ad_report_task/{report_task_id}', 'DELETE'] as const
}

export function getDeleteAdReportTaskReportTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_report_task>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdReportTaskReportTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_report_task(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdReportTaskReportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_report_task>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdReportTaskReportTaskIdMutationOptions<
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

export function getPostBulkCreateNegativeKeywordMutationKey() {
  return ['bulk_create_negative_keyword', '/bulk_create_negative_keyword', 'POST'] as const
}

export function getPostBulkCreateNegativeKeywordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulk_create_negative_keyword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bulk_create_negative_keyword.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bulk_create_negative_keyword.post>[0]
      options?: Parameters<typeof client.bulk_create_negative_keyword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkCreateNegativeKeywordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk_create_negative_keyword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkCreateNegativeKeyword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulk_create_negative_keyword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk_create_negative_keyword.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.bulk_create_negative_keyword.post>[0]
          options?: Parameters<typeof client.bulk_create_negative_keyword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkCreateNegativeKeywordMutationOptions<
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

export function getPostBulkUpdateNegativeKeywordMutationKey() {
  return ['bulk_update_negative_keyword', '/bulk_update_negative_keyword', 'POST'] as const
}

export function getPostBulkUpdateNegativeKeywordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulk_update_negative_keyword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bulk_update_negative_keyword.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bulk_update_negative_keyword.post>[0]
      options?: Parameters<typeof client.bulk_update_negative_keyword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkUpdateNegativeKeywordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulk_update_negative_keyword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkUpdateNegativeKeyword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulk_update_negative_keyword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.bulk_update_negative_keyword.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.bulk_update_negative_keyword.post>[0]
          options?: Parameters<typeof client.bulk_update_negative_keyword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBulkUpdateNegativeKeywordMutationOptions<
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

export function getPostItemPriceMarkdownMutationKey() {
  return ['item_price_markdown', '/item_price_markdown', 'POST'] as const
}

export function getPostItemPriceMarkdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item_price_markdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item_price_markdown.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item_price_markdown.post>[0]
      options?: Parameters<typeof client.item_price_markdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemPriceMarkdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item_price_markdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemPriceMarkdown<
  TError = Exclude<Awaited<ReturnType<typeof client.item_price_markdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.item_price_markdown.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.item_price_markdown.post>[0]
          options?: Parameters<typeof client.item_price_markdown.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemPriceMarkdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemPriceMarkdownPromotionIdQueryKey(
  params: Parameters<typeof client.item_price_markdown>[0],
) {
  return ['item_price_markdown', '/item_price_markdown/{promotion_id}', params] as const
}

export function getItemPriceMarkdownPromotionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: Parameters<ReturnType<typeof client.item_price_markdown>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemPriceMarkdownPromotionIdQueryKey>
  >({
    queryKey: getItemPriceMarkdownPromotionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .item_price_markdown(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemPriceMarkdownPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemPriceMarkdownPromotionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.item_price_markdown>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItemPriceMarkdownPromotionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItemPriceMarkdownPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemPriceMarkdownPromotionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.item_price_markdown>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItemPriceMarkdownPromotionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutItemPriceMarkdownPromotionIdMutationKey() {
  return ['item_price_markdown', '/item_price_markdown/{promotion_id}', 'PUT'] as const
}

export function getPutItemPriceMarkdownPromotionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.item_price_markdown>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[0]
      options?: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItemPriceMarkdownPromotionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item_price_markdown(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutItemPriceMarkdownPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[0]
          options?: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItemPriceMarkdownPromotionIdMutationOptions<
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

export function getDeleteItemPriceMarkdownPromotionIdMutationKey() {
  return ['item_price_markdown', '/item_price_markdown/{promotion_id}', 'DELETE'] as const
}

export function getDeleteItemPriceMarkdownPromotionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.item_price_markdown>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemPriceMarkdownPromotionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item_price_markdown(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemPriceMarkdownPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemPriceMarkdownPromotionIdMutationOptions<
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

export function getPostItemPromotionMutationKey() {
  return ['item_promotion', '/item_promotion', 'POST'] as const
}

export function getPostItemPromotionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item_promotion.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item_promotion.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item_promotion.post>[0]
      options?: Parameters<typeof client.item_promotion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemPromotionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item_promotion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemPromotion<
  TError = Exclude<Awaited<ReturnType<typeof client.item_promotion.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.item_promotion.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.item_promotion.post>[0]
          options?: Parameters<typeof client.item_promotion.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemPromotionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemPromotionPromotionIdQueryKey(
  params: Parameters<typeof client.item_promotion>[0],
) {
  return ['item_promotion', '/item_promotion/{promotion_id}', params] as const
}

export function getItemPromotionPromotionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: Parameters<ReturnType<typeof client.item_promotion>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemPromotionPromotionIdQueryKey>
  >({
    queryKey: getItemPromotionPromotionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .item_promotion(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemPromotionPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemPromotionPromotionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.item_promotion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItemPromotionPromotionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItemPromotionPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemPromotionPromotionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.item_promotion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItemPromotionPromotionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutItemPromotionPromotionIdMutationKey() {
  return ['item_promotion', '/item_promotion/{promotion_id}', 'PUT'] as const
}

export function getPutItemPromotionPromotionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.item_promotion>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.item_promotion>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.item_promotion>['put']>[0]
      options?: Parameters<ReturnType<typeof client.item_promotion>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItemPromotionPromotionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item_promotion(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutItemPromotionPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.item_promotion>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.item_promotion>['put']>[0]
          options?: Parameters<ReturnType<typeof client.item_promotion>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItemPromotionPromotionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteItemPromotionPromotionIdMutationKey() {
  return ['item_promotion', '/item_promotion/{promotion_id}', 'DELETE'] as const
}

export function getDeleteItemPromotionPromotionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.item_promotion>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.item_promotion>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemPromotionPromotionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item_promotion(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemPromotionPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.item_promotion>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemPromotionPromotionIdMutationOptions<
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

export function getNegativeKeywordQueryKey(
  options?: Parameters<typeof client.negative_keyword.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['negative_keyword', '/negative_keyword', keyArgs] as const
}

export function getNegativeKeywordQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.get>>['error'], null>,
>(options?: Parameters<typeof client.negative_keyword.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNegativeKeywordQueryKey>
  >({
    queryKey: getNegativeKeywordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.negative_keyword.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNegativeKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNegativeKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.negative_keyword.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNegativeKeywordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNegativeKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNegativeKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.negative_keyword.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNegativeKeywordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNegativeKeywordMutationKey() {
  return ['negative_keyword', '/negative_keyword', 'POST'] as const
}

export function getPostNegativeKeywordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.negative_keyword.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.negative_keyword.post>[0]
      options?: Parameters<typeof client.negative_keyword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNegativeKeywordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.negative_keyword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNegativeKeyword<
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.negative_keyword.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.negative_keyword.post>[0]
          options?: Parameters<typeof client.negative_keyword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNegativeKeywordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNegativeKeywordNegativeKeywordIdQueryKey(
  params: Parameters<typeof client.negative_keyword>[0],
) {
  return ['negative_keyword', '/negative_keyword/{negative_keyword_id}', params] as const
}

export function getNegativeKeywordNegativeKeywordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.negative_keyword>[0],
  options?: Parameters<ReturnType<typeof client.negative_keyword>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNegativeKeywordNegativeKeywordIdQueryKey>
  >({
    queryKey: getNegativeKeywordNegativeKeywordIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .negative_keyword(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNegativeKeywordNegativeKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.negative_keyword>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNegativeKeywordNegativeKeywordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.negative_keyword>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNegativeKeywordNegativeKeywordIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNegativeKeywordNegativeKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.negative_keyword>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNegativeKeywordNegativeKeywordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.negative_keyword>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNegativeKeywordNegativeKeywordIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNegativeKeywordNegativeKeywordIdMutationKey() {
  return ['negative_keyword', '/negative_keyword/{negative_keyword_id}', 'PUT'] as const
}

export function getPutNegativeKeywordNegativeKeywordIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.negative_keyword>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.negative_keyword>['put']>[0]
      options?: Parameters<ReturnType<typeof client.negative_keyword>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNegativeKeywordNegativeKeywordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.negative_keyword(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNegativeKeywordNegativeKeywordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.negative_keyword>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.negative_keyword>['put']>[0]
          options?: Parameters<ReturnType<typeof client.negative_keyword>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNegativeKeywordNegativeKeywordIdMutationOptions<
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

export function getPromotionQueryKey(options: Parameters<typeof client.promotion.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotion', '/promotion', keyArgs] as const
}

export function getPromotionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion.get>>['error'], null>,
>(options: Parameters<typeof client.promotion.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPromotionQueryKey>
  >({
    queryKey: getPromotionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.promotion.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePromotion<
  TData = Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.promotion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPromotionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePromotion<
  TData = Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.promotion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPromotionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPromotionPromotionIdGetListingSetQueryKey(
  params: Parameters<typeof client.promotion>[0],
  options?: Parameters<ReturnType<typeof client.promotion>['get_listing_set']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotion', '/promotion/{promotion_id}/get_listing_set', params, keyArgs] as const
}

export function getPromotionPromotionIdGetListingSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: Parameters<ReturnType<typeof client.promotion>['get_listing_set']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPromotionPromotionIdGetListingSetQueryKey>
  >({
    queryKey: getPromotionPromotionIdGetListingSetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .promotion(params)
        .get_listing_set.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePromotionPromotionIdGetListingSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionPromotionIdGetListingSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.promotion>['get_listing_set']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPromotionPromotionIdGetListingSetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePromotionPromotionIdGetListingSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionPromotionIdGetListingSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.promotion>['get_listing_set']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPromotionPromotionIdGetListingSetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPromotionPromotionIdPauseMutationKey() {
  return ['promotion', '/promotion/{promotion_id}/pause', 'POST'] as const
}

export function getPostPromotionPromotionIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.promotion>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.promotion>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPromotionPromotionIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.promotion(params).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPromotionPromotionIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.promotion>['pause']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[0]
          options?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPromotionPromotionIdPauseMutationOptions<TError, TOnMutateResult>(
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

export function getPostPromotionPromotionIdResumeMutationKey() {
  return ['promotion', '/promotion/{promotion_id}/resume', 'POST'] as const
}

export function getPostPromotionPromotionIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.promotion>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.promotion>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPromotionPromotionIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.promotion(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPromotionPromotionIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.promotion>['resume']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[0]
          options?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPromotionPromotionIdResumeMutationOptions<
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

export function getPromotionReportQueryKey(
  options: Parameters<typeof client.promotion_report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotion_report', '/promotion_report', keyArgs] as const
}

export function getPromotionReportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_report.get>>['error'], null>,
>(options: Parameters<typeof client.promotion_report.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPromotionReportQueryKey>
  >({
    queryKey: getPromotionReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.promotion_report.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePromotionReport<
  TData = Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_report.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.promotion_report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPromotionReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePromotionReport<
  TData = Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_report.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.promotion_report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPromotionReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPromotionSummaryReportQueryKey(
  options: Parameters<typeof client.promotion_summary_report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotion_summary_report', '/promotion_summary_report', keyArgs] as const
}

export function getPromotionSummaryReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_summary_report.get>>['error'], null>,
>(options: Parameters<typeof client.promotion_summary_report.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPromotionSummaryReportQueryKey>
  >({
    queryKey: getPromotionSummaryReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.promotion_summary_report.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePromotionSummaryReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_summary_report.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionSummaryReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.promotion_summary_report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPromotionSummaryReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePromotionSummaryReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_summary_report.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionSummaryReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.promotion_summary_report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPromotionSummaryReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
