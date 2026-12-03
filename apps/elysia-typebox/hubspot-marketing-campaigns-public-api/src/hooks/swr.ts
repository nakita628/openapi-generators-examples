import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getGetMarketingCampaigns202609Key(
  options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/campaigns/2026-09', keyArgs] as const
}

export function useGetMarketingCampaigns202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingCampaigns202609Key() {
  return ['marketing', '/marketing/campaigns/2026-09', 'POST'] as const
}

export function usePostMarketingCampaigns202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingCampaigns202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[0]
        options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'].post(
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

export function getGetMarketingCampaigns202609AssetTypesKey() {
  return ['marketing', '/marketing/campaigns/2026-09/asset-types'] as const
}

export function useGetMarketingCampaigns202609AssetTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609AssetTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09']['asset-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609AssetTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609AssetTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['asset-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09']['asset-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingCampaigns202609BatchArchiveKey() {
  return ['marketing', '/marketing/campaigns/2026-09/batch/archive', 'POST'] as const
}

export function usePostMarketingCampaigns202609BatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingCampaigns202609BatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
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
              (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'].batch.archive.post(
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

export function getPostMarketingCampaigns202609BatchCreateKey() {
  return ['marketing', '/marketing/campaigns/2026-09/batch/create', 'POST'] as const
}

export function usePostMarketingCampaigns202609BatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>[0]
      options?: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingCampaigns202609BatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']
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
              (typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'].batch.create.post(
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

export function getPostMarketingCampaigns202609BatchReadKey() {
  return ['marketing', '/marketing/campaigns/2026-09/batch/read', 'POST'] as const
}

export function usePostMarketingCampaigns202609BatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>[0]
      options?: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingCampaigns202609BatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']>[0]
        options?: Parameters<
          (typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']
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
              (typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'].batch.read.post(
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

export function getPostMarketingCampaigns202609BatchUpdateKey() {
  return ['marketing', '/marketing/campaigns/2026-09/batch/update', 'POST'] as const
}

export function usePostMarketingCampaigns202609BatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>[0]
      options?: Parameters<
        (typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingCampaigns202609BatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']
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
              (typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.campaigns)['2026-09']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'].batch.update.post(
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

export function getPostMarketingCampaigns202609CloneKey() {
  return ['marketing', '/marketing/campaigns/2026-09/clone', 'POST'] as const
}

export function usePostMarketingCampaigns202609Clone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[0]
      options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingCampaigns202609CloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[0]
        options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[0]
            options?: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'].clone.post(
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

export function getGetMarketingCampaigns202609CloneAssetTypesKey() {
  return ['marketing', '/marketing/campaigns/2026-09/clone/asset-types'] as const
}

export function useGetMarketingCampaigns202609CloneAssetTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CloneAssetTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'].clone['asset-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CloneAssetTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CloneAssetTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']['asset-types']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'].clone['asset-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingCampaigns202609CloneCampaignGuidStatusKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']>[0],
) {
  return ['marketing', '/marketing/campaigns/2026-09/clone/{campaignGuid}/status', params] as const
}

export function useGetMarketingCampaigns202609CloneCampaignGuidStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CloneCampaignGuidStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09']
          .clone(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CloneCampaignGuidStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']['clone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CloneCampaignGuidStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']['clone']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09']
          .clone(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingCampaigns202609CampaignGuidKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}', params, keyArgs] as const
}

export function useGetMarketingCampaigns202609CampaignGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CampaignGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMarketingCampaigns202609CampaignGuidKey() {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}', 'DELETE'] as const
}

export function useDeleteMarketingCampaigns202609CampaignGuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingCampaigns202609CampaignGuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']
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
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params).delete(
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

export function getPatchMarketingCampaigns202609CampaignGuidKey() {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}', 'PATCH'] as const
}

export function usePatchMarketingCampaigns202609CampaignGuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMarketingCampaigns202609CampaignGuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params).patch(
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

export function getGetMarketingCampaigns202609CampaignGuidAssetsAssetTypeKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMarketingCampaigns202609CampaignGuidAssetsAssetType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidAssetsAssetTypeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .assets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CampaignGuidAssetsAssetType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidAssetsAssetTypeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .assets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .assets(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['assets']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .assets(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingCampaigns202609CampaignGuidBudgetKey() {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}/budget', 'POST'] as const
}

export function usePostMarketingCampaigns202609CampaignGuidBudget<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingCampaigns202609CampaignGuidBudgetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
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
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params).budget.post(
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

export function getGetMarketingCampaigns202609CampaignGuidBudgetTotalsKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
) {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}/budget/totals', params] as const
}

export function useGetMarketingCampaigns202609CampaignGuidBudgetTotals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidBudgetTotalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'](params).budget.totals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CampaignGuidBudgetTotals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidBudgetTotalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']['totals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'](params).budget.totals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingCampaigns202609CampaignGuidBudgetBudgetIdKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0],
) {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    params,
    params2,
  ] as const
}

export function useGetMarketingCampaigns202609CampaignGuidBudgetBudgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidBudgetBudgetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .budget(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CampaignGuidBudgetBudgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidBudgetBudgetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .budget(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMarketingCampaigns202609CampaignGuidBudgetBudgetIdKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMarketingCampaigns202609CampaignGuidBudgetBudgetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['put']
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
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .budget(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']>['delete']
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
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['budget']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .budget(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingCampaigns202609CampaignGuidReportsContactsContactTypeKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
  >[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMarketingCampaigns202609CampaignGuidReportsContactsContactType<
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
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidReportsContactsContactTypeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .reports.contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CampaignGuidReportsContactsContactType<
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
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['contacts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidReportsContactsContactTypeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .reports.contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingCampaigns202609CampaignGuidReportsMetricsKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/reports/metrics',
    params,
    keyArgs,
  ] as const
}

export function useGetMarketingCampaigns202609CampaignGuidReportsMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidReportsMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'](params).reports.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CampaignGuidReportsMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidReportsMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'](params).reports.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMarketingCampaigns202609CampaignGuidReportsRevenueKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/reports/revenue',
    params,
    keyArgs,
  ] as const
}

export function useGetMarketingCampaigns202609CampaignGuidReportsRevenue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidReportsRevenueKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'](params).reports.revenue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CampaignGuidReportsRevenue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidReportsRevenueKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.campaigns)['2026-09']>['reports']['revenue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.campaigns['2026-09'](params).reports.revenue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingCampaigns202609CampaignGuidSpendKey() {
  return ['marketing', '/marketing/campaigns/2026-09/{campaignGuid}/spend', 'POST'] as const
}

export function usePostMarketingCampaigns202609CampaignGuidSpend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingCampaigns202609CampaignGuidSpendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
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
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params).spend.post(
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

export function getGetMarketingCampaigns202609CampaignGuidSpendSpendIdKey(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0],
) {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    params,
    params2,
  ] as const
}

export function useGetMarketingCampaigns202609CampaignGuidSpendSpendId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidSpendSpendIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .spend(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingCampaigns202609CampaignGuidSpendSpendId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingCampaigns202609CampaignGuidSpendSpendIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .spend(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMarketingCampaigns202609CampaignGuidSpendSpendIdKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMarketingCampaigns202609CampaignGuidSpendSpendIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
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
              ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .spend(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMarketingCampaigns202609CampaignGuidSpendSpendIdKey() {
  return [
    'marketing',
    '/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client.marketing.campaigns)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingCampaigns202609CampaignGuidSpendSpendIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']>['delete']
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
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.campaigns)['2026-09']>['spend']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.campaigns['2026-09'](params)
          .spend(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
