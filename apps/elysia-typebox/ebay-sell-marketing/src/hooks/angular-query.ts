import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectAdCampaign<
  TData = Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdCampaignQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_campaign.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdCampaignQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostAdCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdCampaignFindCampaignByAdReference<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignFindCampaignByAdReferenceQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectAdCampaignGetCampaignByName<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAdCampaignGetCampaignByNameQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectAdCampaignCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignCampaignIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDeleteAdCampaignCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdCampaignCampaignIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdCampaignCampaignIdAd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignCampaignIdAdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostAdCampaignCampaignIdAd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdAdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdCampaignCampaignIdAdAdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignCampaignIdAdAdIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectDeleteAdCampaignCampaignIdAdAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdCampaignCampaignIdAdAdIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdAdAdIdUpdateBid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdAdAdIdUpdateBidMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdCampaignCampaignIdAdGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignCampaignIdAdGroupQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostAdCampaignCampaignIdAdGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdAdGroupMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdCampaignCampaignIdAdGroupAdGroupId<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignCampaignIdAdGroupAdGroupIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutAdCampaignCampaignIdAdGroupAdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdCampaignCampaignIdAdGroupAdGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBids<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywords<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkCreateAdsByInventoryReference<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkCreateAdsByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdBulkCreateAdsByListingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkCreateKeyword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdBulkCreateKeywordMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkDeleteAdsByInventoryReference<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkDeleteAdsByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdBulkDeleteAdsByListingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReference<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkUpdateAdsBidByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdBulkUpdateAdsBidByListingIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkUpdateAdsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdBulkUpdateAdsStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkUpdateAdsStatusByListingId<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdBulkUpdateKeyword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdBulkUpdateKeywordMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdCloneMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdCreateAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdCampaignCampaignIdCreateAdsByInventoryReferenceMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdDeleteAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAdCampaignCampaignIdDeleteAdsByInventoryReferenceMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdEnd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['end']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdEndMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdCampaignCampaignIdGetAdsByInventoryReference<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAdCampaignCampaignIdGetAdsByInventoryReferenceQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectAdCampaignCampaignIdKeyword<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignCampaignIdKeywordQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostAdCampaignCampaignIdKeyword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdKeywordMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdCampaignCampaignIdKeywordKeywordId<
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
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignCampaignIdKeywordKeywordIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutAdCampaignCampaignIdKeywordKeywordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  params2: () => Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdCampaignCampaignIdKeywordKeywordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdPauseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdResumeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdCampaignCampaignIdSuggestItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdCampaignCampaignIdSuggestItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostAdCampaignCampaignIdUpdateAdRateStrategy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdUpdateAdRateStrategyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdUpdateCampaignBudget<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdUpdateCampaignBudgetMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAdCampaignCampaignIdUpdateCampaignIdentification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_campaign>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdCampaignCampaignIdUpdateCampaignIdentificationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdReportReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ad_report>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdReportReportIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectAdReportMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_report_metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_metadata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_report_metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_report_metadata.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdReportMetadataQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectAdReportMetadataReportType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ad_report_metadata>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdReportMetadataReportTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectAdReportTask<
  TData = Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdReportTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_report_task.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdReportTaskQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostAdReportTask<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdReportTaskMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAdReportTaskReportTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ad_report_task>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdReportTaskReportTaskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDeleteAdReportTaskReportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ad_report_task>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdReportTaskReportTaskIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostBulkCreateNegativeKeyword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulk_create_negative_keyword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBulkCreateNegativeKeywordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostBulkUpdateNegativeKeyword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulk_update_negative_keyword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBulkUpdateNegativeKeywordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostItemPriceMarkdown<
  TError = Exclude<Awaited<ReturnType<typeof client.item_price_markdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostItemPriceMarkdownMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectItemPriceMarkdownPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.item_price_markdown>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemPriceMarkdownPromotionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutItemPriceMarkdownPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.item_price_markdown>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutItemPriceMarkdownPromotionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteItemPriceMarkdownPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.item_price_markdown>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteItemPriceMarkdownPromotionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostItemPromotion<
  TError = Exclude<Awaited<ReturnType<typeof client.item_promotion.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostItemPromotionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectItemPromotionPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.item_promotion>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getItemPromotionPromotionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutItemPromotionPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.item_promotion>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutItemPromotionPromotionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteItemPromotionPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.item_promotion>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteItemPromotionPromotionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectNegativeKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNegativeKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.negative_keyword.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNegativeKeywordQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostNegativeKeyword<
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNegativeKeywordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectNegativeKeywordNegativeKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.negative_keyword>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNegativeKeywordNegativeKeywordIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutNegativeKeywordNegativeKeywordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.negative_keyword>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutNegativeKeywordNegativeKeywordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPromotion<
  TData = Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.promotion.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPromotionQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPromotionPromotionIdGetListingSet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.promotion>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPromotionPromotionIdGetListingSetQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostPromotionPromotionIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.promotion>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPromotionPromotionIdPauseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostPromotionPromotionIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.promotion>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPromotionPromotionIdResumeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPromotionReport<
  TData = Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_report.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPromotionReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.promotion_report.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPromotionReportQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPromotionSummaryReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_summary_report.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPromotionSummaryReportQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
