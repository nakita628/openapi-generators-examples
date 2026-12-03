import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAdCampaignKey(options?: Parameters<typeof client.ad_campaign.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign', keyArgs] as const
}

export function useGetAdCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_campaign.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_campaign.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ad_campaign.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdCampaignKey() {
  return ['ad_campaign', '/ad_campaign', 'POST'] as const
}

export function usePostAdCampaign<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_campaign.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_campaign.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ad_campaign.post>[0]
      options?: Parameters<typeof client.ad_campaign.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ad_campaign.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ad_campaign.post>[0]
        options?: Parameters<typeof client.ad_campaign.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ad_campaign.post>[0]
            options?: Parameters<typeof client.ad_campaign.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_campaign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdCampaignFindCampaignByAdReferenceKey(
  options?: Parameters<typeof client.ad_campaign.find_campaign_by_ad_reference.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/find_campaign_by_ad_reference', keyArgs] as const
}

export function useGetAdCampaignFindCampaignByAdReference<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_campaign.find_campaign_by_ad_reference.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignFindCampaignByAdReferenceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ad_campaign.find_campaign_by_ad_reference.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignFindCampaignByAdReference<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_campaign.find_campaign_by_ad_reference.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignFindCampaignByAdReferenceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.ad_campaign.find_campaign_by_ad_reference.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ad_campaign.find_campaign_by_ad_reference.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdCampaignGetCampaignByNameKey(
  options: Parameters<typeof client.ad_campaign.get_campaign_by_name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/get_campaign_by_name', keyArgs] as const
}

export function useGetAdCampaignGetCampaignByName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ad_campaign.get_campaign_by_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignGetCampaignByNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign.get_campaign_by_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignGetCampaignByName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ad_campaign.get_campaign_by_name.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignGetCampaignByNameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.ad_campaign.get_campaign_by_name.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign.get_campaign_by_name.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdKey(params: Parameters<typeof client.ad_campaign>[0]) {
  return ['ad_campaign', '/ad_campaign/{campaign_id}', params] as const
}

export function useGetAdCampaignCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdCampaignCampaignIdKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}', 'DELETE'] as const
}

export function useDeleteAdCampaignCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdCampaignCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ad_campaign>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_campaign(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdAdKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad', params, keyArgs] as const
}

export function useGetAdCampaignCampaignIdAd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdAdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).ad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignIdAd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdAdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).ad.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdAdKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad', 'POST'] as const
}

export function usePostAdCampaignCampaignIdAd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdAdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_campaign>['ad']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_campaign(params).ad.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdAdAdIdKey(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
) {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad/{ad_id}', params, params2] as const
}

export function useGetAdCampaignCampaignIdAdAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdAdAdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).ad(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignIdAdAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdAdAdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).ad(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdCampaignCampaignIdAdAdIdKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad/{ad_id}', 'DELETE'] as const
}

export function useDeleteAdCampaignCampaignIdAdAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdCampaignCampaignIdAdAdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .ad(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdAdAdIdUpdateBidKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad/{ad_id}/update_bid', 'POST'] as const
}

export function usePostAdCampaignCampaignIdAdAdIdUpdateBid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdAdAdIdUpdateBidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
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
              ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_campaign>['ad']>['update_bid']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .ad(params2)
          .update_bid.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdAdGroupKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad_group', params, keyArgs] as const
}

export function useGetAdCampaignCampaignIdAdGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdAdGroupKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).ad_group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignIdAdGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdAdGroupKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).ad_group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdAdGroupKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad_group', 'POST'] as const
}

export function usePostAdCampaignCampaignIdAdGroup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdAdGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .ad_group.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdAdGroupAdGroupIdKey(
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

export function useGetAdCampaignCampaignIdAdGroupAdGroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdAdGroupAdGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_campaign(params)
          .ad_group(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignIdAdGroupAdGroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdAdGroupAdGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_campaign(params)
          .ad_group(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdCampaignCampaignIdAdGroupAdGroupIdKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}', 'PUT'] as const
}

export function usePutAdCampaignCampaignIdAdGroupAdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdCampaignCampaignIdAdGroupAdGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']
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
              ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .ad_group(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_bids',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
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
              ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_bids']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .ad_group(params2)
          .suggest_bids.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_keywords',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['ad_group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_campaign>['ad_group']>['suggest_keywords']['post']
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
                ReturnType<typeof client.ad_campaign>['ad_group']
              >['suggest_keywords']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.ad_campaign>['ad_group']
              >['suggest_keywords']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .ad_group(params2)
          .suggest_keywords.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_create_ads_by_inventory_reference',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_inventory_reference']['post']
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
                typeof client.ad_campaign
              >['bulk_create_ads_by_inventory_reference']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.ad_campaign
              >['bulk_create_ads_by_inventory_reference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_create_ads_by_inventory_reference.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkCreateAdsByListingIdKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_create_ads_by_listing_id',
    'POST',
  ] as const
}

export function usePostAdCampaignCampaignIdBulkCreateAdsByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkCreateAdsByListingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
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
              ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['bulk_create_ads_by_listing_id']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_create_ads_by_listing_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkCreateKeywordKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/bulk_create_keyword', 'POST'] as const
}

export function usePostAdCampaignCampaignIdBulkCreateKeyword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkCreateKeywordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']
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
              ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['bulk_create_keyword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_create_keyword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_delete_ads_by_inventory_reference',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_inventory_reference']['post']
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
                typeof client.ad_campaign
              >['bulk_delete_ads_by_inventory_reference']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.ad_campaign
              >['bulk_delete_ads_by_inventory_reference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_delete_ads_by_inventory_reference.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkDeleteAdsByListingIdKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_delete_ads_by_listing_id',
    'POST',
  ] as const
}

export function usePostAdCampaignCampaignIdBulkDeleteAdsByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkDeleteAdsByListingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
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
              ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['bulk_delete_ads_by_listing_id']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_delete_ads_by_listing_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_inventory_reference',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.ad_campaign
              >['bulk_update_ads_bid_by_inventory_reference']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.ad_campaign
              >['bulk_update_ads_bid_by_inventory_reference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_update_ads_bid_by_inventory_reference.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkUpdateAdsBidByListingIdKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_listing_id',
    'POST',
  ] as const
}

export function usePostAdCampaignCampaignIdBulkUpdateAdsBidByListingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkUpdateAdsBidByListingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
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
              ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['bulk_update_ads_bid_by_listing_id']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_update_ads_bid_by_listing_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkUpdateAdsStatusKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/bulk_update_ads_status', 'POST'] as const
}

export function usePostAdCampaignCampaignIdBulkUpdateAdsStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkUpdateAdsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']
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
              ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['bulk_update_ads_status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_update_ads_status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/bulk_update_ads_status_by_listing_id',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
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
              ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['bulk_update_ads_status_by_listing_id']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_update_ads_status_by_listing_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdBulkUpdateKeywordKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/bulk_update_keyword', 'POST'] as const
}

export function usePostAdCampaignCampaignIdBulkUpdateKeyword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdBulkUpdateKeywordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']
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
              ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['bulk_update_keyword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .bulk_update_keyword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdCloneKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/clone', 'POST'] as const
}

export function usePostAdCampaignCampaignIdClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['clone']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_campaign>['clone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_campaign(params).clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdCreateAdsByInventoryReferenceKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/create_ads_by_inventory_reference',
    'POST',
  ] as const
}

export function usePostAdCampaignCampaignIdCreateAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdCreateAdsByInventoryReferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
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
              ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['create_ads_by_inventory_reference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .create_ads_by_inventory_reference.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdDeleteAdsByInventoryReferenceKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/delete_ads_by_inventory_reference',
    'POST',
  ] as const
}

export function usePostAdCampaignCampaignIdDeleteAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdDeleteAdsByInventoryReferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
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
              ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['delete_ads_by_inventory_reference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .delete_ads_by_inventory_reference.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdEndKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/end', 'POST'] as const
}

export function usePostAdCampaignCampaignIdEnd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['end']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['end']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdEndKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['end']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_campaign>['end']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_campaign(params).end.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdGetAdsByInventoryReferenceKey(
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

export function useGetAdCampaignCampaignIdGetAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdGetAdsByInventoryReferenceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_campaign(params)
          .get_ads_by_inventory_reference.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignIdGetAdsByInventoryReference<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdGetAdsByInventoryReferenceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['get_ads_by_inventory_reference']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_campaign(params)
          .get_ads_by_inventory_reference.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdKeywordKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/{campaign_id}/keyword', params, keyArgs] as const
}

export function useGetAdCampaignCampaignIdKeyword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdKeywordKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).keyword.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignIdKeyword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdKeywordKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).keyword.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdKeywordKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/keyword', 'POST'] as const
}

export function usePostAdCampaignCampaignIdKeyword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdKeywordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_campaign>['keyword']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_campaign(params).keyword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdKeywordKeywordIdKey(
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

export function useGetAdCampaignCampaignIdKeywordKeywordId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdKeywordKeywordIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).keyword(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignIdKeywordKeywordId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdKeywordKeywordIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).keyword(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdCampaignCampaignIdKeywordKeywordIdKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/keyword/{keyword_id}', 'PUT'] as const
}

export function usePutAdCampaignCampaignIdKeywordKeywordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  params2: Parameters<ReturnType<typeof client.ad_campaign>['keyword']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdCampaignCampaignIdKeywordKeywordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_campaign>['keyword']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .keyword(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdPauseKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/pause', 'POST'] as const
}

export function usePostAdCampaignCampaignIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['pause']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_campaign>['pause']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_campaign(params).pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdResumeKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/resume', 'POST'] as const
}

export function usePostAdCampaignCampaignIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['resume']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_campaign>['resume']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_campaign(params).resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdCampaignCampaignIdSuggestItemsKey(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: Parameters<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_campaign', '/ad_campaign/{campaign_id}/suggest_items', params, keyArgs] as const
}

export function useGetAdCampaignCampaignIdSuggestItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdSuggestItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).suggest_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdCampaignCampaignIdSuggestItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdCampaignCampaignIdSuggestItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_campaign>['suggest_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_campaign(params).suggest_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdUpdateAdRateStrategyKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/update_ad_rate_strategy', 'POST'] as const
}

export function usePostAdCampaignCampaignIdUpdateAdRateStrategy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdUpdateAdRateStrategyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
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
              ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['update_ad_rate_strategy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .update_ad_rate_strategy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdUpdateCampaignBudgetKey() {
  return ['ad_campaign', '/ad_campaign/{campaign_id}/update_campaign_budget', 'POST'] as const
}

export function usePostAdCampaignCampaignIdUpdateCampaignBudget<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdUpdateCampaignBudgetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']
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
              ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['update_campaign_budget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .update_campaign_budget.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdCampaignCampaignIdUpdateCampaignIdentificationKey() {
  return [
    'ad_campaign',
    '/ad_campaign/{campaign_id}/update_campaign_identification',
    'POST',
  ] as const
}

export function usePostAdCampaignCampaignIdUpdateCampaignIdentification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_campaign>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdCampaignCampaignIdUpdateCampaignIdentificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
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
              ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_campaign>['update_campaign_identification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_campaign(params)
          .update_campaign_identification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdReportReportIdKey(params: Parameters<typeof client.ad_report>[0]) {
  return ['ad_report', '/ad_report/{report_id}', params] as const
}

export function useGetAdReportReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ad_report>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_report>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdReportReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdReportReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ad_report>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_report>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdReportReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdReportMetadataKey() {
  return ['ad_report_metadata', '/ad_report_metadata'] as const
}

export function useGetAdReportMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_metadata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_report_metadata.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_report_metadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdReportMetadataKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ad_report_metadata.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report_metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdReportMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_metadata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_report_metadata.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_report_metadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdReportMetadataKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ad_report_metadata.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report_metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdReportMetadataReportTypeKey(
  params: Parameters<typeof client.ad_report_metadata>[0],
) {
  return ['ad_report_metadata', '/ad_report_metadata/{report_type}', params] as const
}

export function useGetAdReportMetadataReportType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_metadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_report_metadata>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdReportMetadataReportTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report_metadata(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdReportMetadataReportType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_metadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_report_metadata>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdReportMetadataReportTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_metadata>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report_metadata(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdReportTaskKey(options?: Parameters<typeof client.ad_report_task.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_report_task', '/ad_report_task', keyArgs] as const
}

export function useGetAdReportTask<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_report_task.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdReportTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report_task.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdReportTask<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_report_task.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdReportTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ad_report_task.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report_task.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdReportTaskKey() {
  return ['ad_report_task', '/ad_report_task', 'POST'] as const
}

export function usePostAdReportTask<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_report_task.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_report_task.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ad_report_task.post>[0]
      options?: Parameters<typeof client.ad_report_task.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdReportTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ad_report_task.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ad_report_task.post>[0]
        options?: Parameters<typeof client.ad_report_task.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ad_report_task.post>[0]
            options?: Parameters<typeof client.ad_report_task.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_report_task.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdReportTaskReportTaskIdKey(
  params: Parameters<typeof client.ad_report_task>[0],
) {
  return ['ad_report_task', '/ad_report_task/{report_task_id}', params] as const
}

export function useGetAdReportTaskReportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_task>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_report_task>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdReportTaskReportTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report_task(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdReportTaskReportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_task>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_report_task>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdReportTaskReportTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_report_task(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdReportTaskReportTaskIdKey() {
  return ['ad_report_task', '/ad_report_task/{report_task_id}', 'DELETE'] as const
}

export function useDeleteAdReportTaskReportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_report_task>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdReportTaskReportTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_report_task>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ad_report_task>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_report_task(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBulkCreateNegativeKeywordKey() {
  return ['bulk_create_negative_keyword', '/bulk_create_negative_keyword', 'POST'] as const
}

export function usePostBulkCreateNegativeKeyword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulk_create_negative_keyword.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bulk_create_negative_keyword.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bulk_create_negative_keyword.post>[0]
      options?: Parameters<typeof client.bulk_create_negative_keyword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBulkCreateNegativeKeywordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bulk_create_negative_keyword.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bulk_create_negative_keyword.post>[0]
        options?: Parameters<typeof client.bulk_create_negative_keyword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bulk_create_negative_keyword.post>[0]
            options?: Parameters<typeof client.bulk_create_negative_keyword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bulk_create_negative_keyword.post(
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

export function getPostBulkUpdateNegativeKeywordKey() {
  return ['bulk_update_negative_keyword', '/bulk_update_negative_keyword', 'POST'] as const
}

export function usePostBulkUpdateNegativeKeyword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulk_update_negative_keyword.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bulk_update_negative_keyword.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bulk_update_negative_keyword.post>[0]
      options?: Parameters<typeof client.bulk_update_negative_keyword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBulkUpdateNegativeKeywordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bulk_update_negative_keyword.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bulk_update_negative_keyword.post>[0]
        options?: Parameters<typeof client.bulk_update_negative_keyword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bulk_update_negative_keyword.post>[0]
            options?: Parameters<typeof client.bulk_update_negative_keyword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bulk_update_negative_keyword.post(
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

export function getPostItemPriceMarkdownKey() {
  return ['item_price_markdown', '/item_price_markdown', 'POST'] as const
}

export function usePostItemPriceMarkdown<
  TError = Exclude<Awaited<ReturnType<typeof client.item_price_markdown.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item_price_markdown.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item_price_markdown.post>[0]
      options?: Parameters<typeof client.item_price_markdown.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemPriceMarkdownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.item_price_markdown.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item_price_markdown.post>[0]
        options?: Parameters<typeof client.item_price_markdown.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item_price_markdown.post>[0]
            options?: Parameters<typeof client.item_price_markdown.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item_price_markdown.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemPriceMarkdownPromotionIdKey(
  params: Parameters<typeof client.item_price_markdown>[0],
) {
  return ['item_price_markdown', '/item_price_markdown/{promotion_id}', params] as const
}

export function useGetItemPriceMarkdownPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.item_price_markdown>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemPriceMarkdownPromotionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.item_price_markdown(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemPriceMarkdownPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.item_price_markdown>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemPriceMarkdownPromotionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.item_price_markdown(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutItemPriceMarkdownPromotionIdKey() {
  return ['item_price_markdown', '/item_price_markdown/{promotion_id}', 'PUT'] as const
}

export function usePutItemPriceMarkdownPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[0]
        options?: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutItemPriceMarkdownPromotionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[0]
        options?: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[0]
            options?: Parameters<ReturnType<typeof client.item_price_markdown>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.item_price_markdown(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteItemPriceMarkdownPromotionIdKey() {
  return ['item_price_markdown', '/item_price_markdown/{promotion_id}', 'DELETE'] as const
}

export function useDeleteItemPriceMarkdownPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_price_markdown>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteItemPriceMarkdownPromotionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_price_markdown>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.item_price_markdown>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .item_price_markdown(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostItemPromotionKey() {
  return ['item_promotion', '/item_promotion', 'POST'] as const
}

export function usePostItemPromotion<
  TError = Exclude<Awaited<ReturnType<typeof client.item_promotion.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.item_promotion.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.item_promotion.post>[0]
      options?: Parameters<typeof client.item_promotion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostItemPromotionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.item_promotion.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.item_promotion.post>[0]
        options?: Parameters<typeof client.item_promotion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.item_promotion.post>[0]
            options?: Parameters<typeof client.item_promotion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.item_promotion.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetItemPromotionPromotionIdKey(
  params: Parameters<typeof client.item_promotion>[0],
) {
  return ['item_promotion', '/item_promotion/{promotion_id}', params] as const
}

export function useGetItemPromotionPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.item_promotion>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemPromotionPromotionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.item_promotion(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemPromotionPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.item_promotion>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemPromotionPromotionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_promotion>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.item_promotion(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutItemPromotionPromotionIdKey() {
  return ['item_promotion', '/item_promotion/{promotion_id}', 'PUT'] as const
}

export function usePutItemPromotionPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_promotion>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.item_promotion>['put']>[0]
        options?: Parameters<ReturnType<typeof client.item_promotion>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutItemPromotionPromotionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_promotion>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.item_promotion>['put']>[0]
        options?: Parameters<ReturnType<typeof client.item_promotion>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.item_promotion>['put']>[0]
            options?: Parameters<ReturnType<typeof client.item_promotion>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.item_promotion(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteItemPromotionPromotionIdKey() {
  return ['item_promotion', '/item_promotion/{promotion_id}', 'DELETE'] as const
}

export function useDeleteItemPromotionPromotionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.item_promotion>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.item_promotion>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_promotion>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteItemPromotionPromotionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.item_promotion>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.item_promotion>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.item_promotion(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNegativeKeywordKey(
  options?: Parameters<typeof client.negative_keyword.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['negative_keyword', '/negative_keyword', keyArgs] as const
}

export function useGetNegativeKeyword<
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.negative_keyword.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNegativeKeywordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.negative_keyword.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNegativeKeyword<
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.negative_keyword.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNegativeKeywordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.negative_keyword.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.negative_keyword.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNegativeKeywordKey() {
  return ['negative_keyword', '/negative_keyword', 'POST'] as const
}

export function usePostNegativeKeyword<
  TError = Exclude<Awaited<ReturnType<typeof client.negative_keyword.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.negative_keyword.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.negative_keyword.post>[0]
      options?: Parameters<typeof client.negative_keyword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNegativeKeywordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.negative_keyword.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.negative_keyword.post>[0]
        options?: Parameters<typeof client.negative_keyword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.negative_keyword.post>[0]
            options?: Parameters<typeof client.negative_keyword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.negative_keyword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNegativeKeywordNegativeKeywordIdKey(
  params: Parameters<typeof client.negative_keyword>[0],
) {
  return ['negative_keyword', '/negative_keyword/{negative_keyword_id}', params] as const
}

export function useGetNegativeKeywordNegativeKeywordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.negative_keyword>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.negative_keyword>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNegativeKeywordNegativeKeywordIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.negative_keyword(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNegativeKeywordNegativeKeywordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.negative_keyword>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.negative_keyword>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNegativeKeywordNegativeKeywordIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.negative_keyword(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNegativeKeywordNegativeKeywordIdKey() {
  return ['negative_keyword', '/negative_keyword/{negative_keyword_id}', 'PUT'] as const
}

export function usePutNegativeKeywordNegativeKeywordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.negative_keyword>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.negative_keyword>['put']>[0]
        options?: Parameters<ReturnType<typeof client.negative_keyword>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNegativeKeywordNegativeKeywordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.negative_keyword>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.negative_keyword>['put']>[0]
        options?: Parameters<ReturnType<typeof client.negative_keyword>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.negative_keyword>['put']>[0]
            options?: Parameters<ReturnType<typeof client.negative_keyword>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.negative_keyword(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPromotionKey(options: Parameters<typeof client.promotion.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotion', '/promotion', keyArgs] as const
}

export function useGetPromotion<
  TError = Exclude<Awaited<ReturnType<typeof client.promotion.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.promotion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromotionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.promotion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPromotion<
  TError = Exclude<Awaited<ReturnType<typeof client.promotion.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.promotion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromotionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.promotion.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.promotion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPromotionPromotionIdGetListingSetKey(
  params: Parameters<typeof client.promotion>[0],
  options?: Parameters<ReturnType<typeof client.promotion>['get_listing_set']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotion', '/promotion/{promotion_id}/get_listing_set', params, keyArgs] as const
}

export function useGetPromotionPromotionIdGetListingSet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.promotion>['get_listing_set']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromotionPromotionIdGetListingSetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.promotion(params).get_listing_set.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPromotionPromotionIdGetListingSet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.promotion>['get_listing_set']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromotionPromotionIdGetListingSetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.promotion>['get_listing_set']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.promotion(params).get_listing_set.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPromotionPromotionIdPauseKey() {
  return ['promotion', '/promotion/{promotion_id}/pause', 'POST'] as const
}

export function usePostPromotionPromotionIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['pause']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.promotion>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPromotionPromotionIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.promotion>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.promotion>['pause']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.promotion(params).pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPromotionPromotionIdResumeKey() {
  return ['promotion', '/promotion/{promotion_id}/resume', 'POST'] as const
}

export function usePostPromotionPromotionIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.promotion>['resume']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.promotion>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.promotion>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPromotionPromotionIdResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.promotion>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.promotion>['resume']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.promotion(params).resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPromotionReportKey(
  options: Parameters<typeof client.promotion_report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotion_report', '/promotion_report', keyArgs] as const
}

export function useGetPromotionReport<
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_report.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.promotion_report.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromotionReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.promotion_report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPromotionReport<
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_report.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.promotion_report.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromotionReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.promotion_report.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.promotion_report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPromotionSummaryReportKey(
  options: Parameters<typeof client.promotion_summary_report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['promotion_summary_report', '/promotion_summary_report', keyArgs] as const
}

export function useGetPromotionSummaryReport<
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_summary_report.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.promotion_summary_report.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromotionSummaryReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.promotion_summary_report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPromotionSummaryReport<
  TError = Exclude<Awaited<ReturnType<typeof client.promotion_summary_report.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.promotion_summary_report.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromotionSummaryReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.promotion_summary_report.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.promotion_summary_report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
