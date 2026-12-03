import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetDownloadResourceNameKey(params: Parameters<typeof client.download>[0]) {
  return ['download', '/download/{resourceName}', params] as const
}

export function useGetDownloadResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.download>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.download>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDownloadResourceNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.download(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDownloadResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.download>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.download>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDownloadResourceNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.download(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMediaResourceNameKey() {
  return ['media', '/media/{resourceName}', 'POST'] as const
}

export function usePostMediaResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.media>['post']>[0]
        options?: Parameters<ReturnType<typeof client.media>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaResourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.media>['post']>[0]
        options?: Parameters<ReturnType<typeof client.media>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.media>['post']>[0]
            options?: Parameters<ReturnType<typeof client.media>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.media(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersKey(options?: Parameters<typeof client.v2.advertisers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers', keyArgs] as const
}

export function useGetV2Advertisers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.advertisers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.advertisers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.advertisers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.advertisers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Advertisers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.advertisers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.advertisers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.advertisers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.advertisers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersKey() {
  return ['v2', '/v2/advertisers', 'POST'] as const
}

export function usePostV2Advertisers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.advertisers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.advertisers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.advertisers.post>[0]
      options?: Parameters<typeof client.v2.advertisers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.advertisers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.advertisers.post>[0]
        options?: Parameters<typeof client.v2.advertisers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.advertisers.post>[0]
            options?: Parameters<typeof client.v2.advertisers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.advertisers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
) {
  return ['v2', '/v2/advertisers/{advertiserId}', params] as const
}

export function useGetV2AdvertisersAdvertiserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}', 'DELETE'] as const
}

export function useDeleteV2AdvertisersAdvertiserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2AdvertisersAdvertiserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.advertisers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}', 'PATCH'] as const
}

export function usePatchV2AdvertisersAdvertiserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AdvertisersAdvertiserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.advertisers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdAssetsKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/assets', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['assets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['assets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['assets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['assets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .assets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdCampaignsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCampaignsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCampaignsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdCampaignsKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
) {
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns/{campaignId}', params, params2] as const
}

export function useGetV2AdvertisersAdvertiserIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdCampaignsCampaignIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns/{campaignId}', 'DELETE'] as const
}

export function useDeleteV2AdvertisersAdvertiserIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2AdvertisersAdvertiserIdCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdCampaignsCampaignIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/campaigns/{campaignId}', 'PATCH'] as const
}

export function usePatchV2AdvertisersAdvertiserIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AdvertisersAdvertiserIdCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
  >[0],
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
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/campaigns/{campaignId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
              >['assignedTargetingOptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['campaigns']>['targetingTypes']
              >['assignedTargetingOptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .campaigns(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdChannelsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/channels', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdChannelsKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/channels', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['channels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdChannelsChannelIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/channels/{channelId}', 'PATCH'] as const
}

export function usePatchV2AdvertisersAdvertiserIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AdvertisersAdvertiserIdChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .channels(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdChannelsChannelIdSitesKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/channels/{channelId}/sites',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdChannelsChannelIdSites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdChannelsChannelIdSitesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .channels(params2)
          .sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdChannelsChannelIdSites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdChannelsChannelIdSitesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .channels(params2)
          .sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/channels/{channelId}/sites/{urlOrAppId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .channels(params2)
          .sites(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/channels/{channelId}/sites:bulkEdit',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:bulkEdit']['post']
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
                ReturnType<typeof client.v2.advertisers>['channels']
              >['sites:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['channels']
              >['sites:bulkEdit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .channels(params2)
          ['sites:bulkEdit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/channels/{channelId}/sites:replace',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['channels']>['sites:replace']['post']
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
                ReturnType<typeof client.v2.advertisers>['channels']
              >['sites:replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['channels']
              >['sites:replace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .channels(params2)
          ['sites:replace'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdCreativesKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/creatives', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCreativesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCreativesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdCreativesKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/creatives', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdCreativesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .creatives.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdCreativesCreativeIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0],
) {
  return ['v2', '/v2/advertisers/{advertiserId}/creatives/{creativeId}', params, params2] as const
}

export function useGetV2AdvertisersAdvertiserIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCreativesCreativeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .creatives(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdCreativesCreativeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .creatives(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdCreativesCreativeIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/creatives/{creativeId}', 'DELETE'] as const
}

export function useDeleteV2AdvertisersAdvertiserIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2AdvertisersAdvertiserIdCreativesCreativeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .creatives(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdCreativesCreativeIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/creatives/{creativeId}', 'PATCH'] as const
}

export function usePatchV2AdvertisersAdvertiserIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['creatives']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AdvertisersAdvertiserIdCreativesCreativeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['creatives']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .creatives(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdInsertionOrdersKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/insertionOrders', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdInsertionOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInsertionOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdInsertionOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInsertionOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdInsertionOrdersKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/insertionOrders', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdInsertionOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdInsertionOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['insertionOrders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
    params,
    params2,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
    'DELETE',
  ] as const
}

export function useDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
    'PATCH',
  ] as const
}

export function usePatchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
  >[0],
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
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['insertionOrders']
              >['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['insertionOrders']
              >['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
            params4,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
            params4,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['insertionOrders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['insertionOrders']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .insertionOrders(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdInvoicesKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/invoices', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/invoices:lookupInvoiceCurrency',
    params,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['invoices:lookupInvoiceCurrency'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.advertisers>['invoices:lookupInvoiceCurrency']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['invoices:lookupInvoiceCurrency'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdLineItemsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).lineItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).lineItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdLineItemsKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdLineItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
) {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}', params, params2] as const
}

export function useGetV2AdvertisersAdvertiserIdLineItemsLineItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdLineItemsLineItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}', 'DELETE'] as const
}

export function useDeleteV2AdvertisersAdvertiserIdLineItemsLineItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdLineItemsLineItemIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}', 'PATCH'] as const
}

export function usePatchV2AdvertisersAdvertiserIdLineItemsLineItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AdvertisersAdvertiserIdLineItemsLineItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
  >[0],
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
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
              >['assignedTargetingOptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
              >['assignedTargetingOptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['lineItems']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .lineItems(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems:bulkEditAssignedTargetingOptions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.v2.advertisers
              >['lineItems:bulkEditAssignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.advertisers
              >['lineItems:bulkEditAssignedTargetingOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['lineItems:bulkEditAssignedTargetingOptions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.advertisers>['lineItems:bulkListAssignedTargetingOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/lineItems:bulkListAssignedTargetingOptions',
    params,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.advertisers>['lineItems:bulkListAssignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsKey(
            params,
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
              typeof client.v2.advertisers
            >['lineItems:bulkListAssignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['lineItems:bulkListAssignedTargetingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.advertisers>['lineItems:bulkListAssignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsKey(
            params,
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
              typeof client.v2.advertisers
            >['lineItems:bulkListAssignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['lineItems:bulkListAssignedTargetingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdLineItemsBulkUpdateKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems:bulkUpdate', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdLineItemsBulkUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdLineItemsBulkUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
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
              ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['lineItems:bulkUpdate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['lineItems:bulkUpdate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdLineItemsGenerateDefaultKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/lineItems:generateDefault', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdLineItemsGenerateDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdLineItemsGenerateDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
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
              ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['lineItems:generateDefault']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['lineItems:generateDefault'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdLocationListsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/locationLists', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdLocationLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLocationListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).locationLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdLocationLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLocationListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.advertisers(params).locationLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdLocationListsKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/locationLists', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdLocationLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdLocationListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['locationLists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .locationLists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdLocationListsLocationListIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/locationLists/{locationListId}', 'PATCH'] as const
}

export function usePatchV2AdvertisersAdvertiserIdLocationListsLocationListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AdvertisersAdvertiserIdLocationListsLocationListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .locationLists(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['locationLists']
      >['assignedLocations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsKey(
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
              ReturnType<typeof client.v2.advertisers>['locationLists']
            >['assignedLocations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .locationLists(params2)
          .assignedLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['locationLists']
      >['assignedLocations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsKey(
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
              ReturnType<typeof client.v2.advertisers>['locationLists']
            >['assignedLocations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .locationLists(params2)
          .assignedLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v2.advertisers>['locationLists']
              >['assignedLocations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['locationLists']
              >['assignedLocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .locationLists(params2)
          .assignedLocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations/{assignedLocationId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['locationLists']>['assignedLocations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .locationLists(params2)
          .assignedLocations(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations:bulkEdit',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['locationLists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v2.advertisers>['locationLists']
              >['assignedLocations:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['locationLists']
              >['assignedLocations:bulkEdit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .locationLists(params2)
          ['assignedLocations:bulkEdit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdManualTriggersKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/manualTriggers', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdManualTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdManualTriggersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .manualTriggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdManualTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdManualTriggersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .manualTriggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdManualTriggersKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/manualTriggers', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdManualTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdManualTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['manualTriggers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .manualTriggers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdManualTriggersTriggerIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/manualTriggers/{triggerId}',
    params,
    params2,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdManualTriggersTriggerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdManualTriggersTriggerIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .manualTriggers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdManualTriggersTriggerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdManualTriggersTriggerIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .manualTriggers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdManualTriggersTriggerIdKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/manualTriggers/{triggerId}', 'PATCH'] as const
}

export function usePatchV2AdvertisersAdvertiserIdManualTriggersTriggerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['manualTriggers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2AdvertisersAdvertiserIdManualTriggersTriggerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['manualTriggers']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .manualTriggers(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdNegativeKeywordListsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/negativeKeywordLists', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdNegativeKeywordLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdNegativeKeywordListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdNegativeKeywordLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdNegativeKeywordListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsKey() {
  return ['v2', '/v2/advertisers/{advertiserId}/negativeKeywordLists', 'POST'] as const
}

export function usePostV2AdvertisersAdvertiserIdNegativeKeywordLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AdvertisersAdvertiserIdNegativeKeywordListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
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
              ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywords<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
      >['negativeKeywords']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKey(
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
              ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
            >['negativeKeywords']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists(params2)
          .negativeKeywords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywords<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
      >['negativeKeywords']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKey(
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
              ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
            >['negativeKeywords']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists(params2)
          .negativeKeywords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords/{keywordValue}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>['negativeKeywords']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists(params2)
          .negativeKeywords(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords:bulkEdit',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
              >['negativeKeywords:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
              >['negativeKeywords:bulkEdit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists(params2)
          ['negativeKeywords:bulkEdit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords:replace',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
              >['negativeKeywords:replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['negativeKeywordLists']
              >['negativeKeywords:replace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .negativeKeywordLists(params2)
          ['negativeKeywords:replace'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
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
              ReturnType<typeof client.v2.advertisers>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .targetingTypes(params2)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.advertisers>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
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
              ReturnType<typeof client.v2.advertisers>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .targetingTypes(params2)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v2.advertisers>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .targetingTypes(params2)
          .assignedTargetingOptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['targetingTypes']
              >['assignedTargetingOptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .targetingTypes(params2)
          .assignedTargetingOptions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.advertisers>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['targetingTypes']
              >['assignedTargetingOptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .targetingTypes(params2)
          .assignedTargetingOptions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey() {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['targetingTypes']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.advertisers>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .advertisers(params)
          .targetingTypes(params2)
          .assignedTargetingOptions(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdYoutubeAdGroupAdsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/youtubeAdGroupAds', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdYoutubeAdGroupAds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupAdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroupAds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdYoutubeAdGroupAds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupAdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroupAds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroupAds/{youtubeAdGroupAdId}',
    params,
    params2,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroupAds(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroupAds']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroupAds(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/advertisers/{advertiserId}/youtubeAdGroups', params, keyArgs] as const
}

export function useGetV2AdvertisersAdvertiserIdYoutubeAdGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdYoutubeAdGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroups/{youtubeAdGroupId}',
    params,
    params2,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
  >[0],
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
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']
              >['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroups(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']
              >['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroups(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
) {
  return [
    'v2',
    '/v2/advertisers/{advertiserId}/youtubeAdGroups/{youtubeAdGroupId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
            params4,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroups(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  params2: Parameters<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
    >['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.advertisers>['youtubeAdGroups']>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
            params4,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          .youtubeAdGroups(params2)
          .targetingTypes(params3)
          .assignedTargetingOptions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsKey(
  params: Parameters<typeof client.v2.advertisers>[0],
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
    params,
    keyArgs,
  ] as const
}

export function useGetV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.v2.advertisers
      >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsKey(
            params,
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
              typeof client.v2.advertisers
            >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.advertisers>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.v2.advertisers
      >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsKey(
            params,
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
              typeof client.v2.advertisers
            >['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .advertisers(params)
          ['youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CombinedAudiencesKey(
  options?: Parameters<typeof client.v2.combinedAudiences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/combinedAudiences', keyArgs] as const
}

export function useGetV2CombinedAudiences<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.combinedAudiences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CombinedAudiencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.combinedAudiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CombinedAudiences<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.combinedAudiences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CombinedAudiencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.combinedAudiences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.combinedAudiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CombinedAudiencesCombinedAudienceIdKey(
  params: Parameters<typeof client.v2.combinedAudiences>[0],
  options?: Parameters<ReturnType<typeof client.v2.combinedAudiences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/combinedAudiences/{combinedAudienceId}', params, keyArgs] as const
}

export function useGetV2CombinedAudiencesCombinedAudienceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.combinedAudiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.combinedAudiences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CombinedAudiencesCombinedAudienceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.combinedAudiences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CombinedAudiencesCombinedAudienceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.combinedAudiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.combinedAudiences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CombinedAudiencesCombinedAudienceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.combinedAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.combinedAudiences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomBiddingAlgorithmsKey(
  options?: Parameters<typeof client.v2.customBiddingAlgorithms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customBiddingAlgorithms', keyArgs] as const
}

export function useGetV2CustomBiddingAlgorithms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customBiddingAlgorithms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomBiddingAlgorithmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customBiddingAlgorithms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomBiddingAlgorithms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customBiddingAlgorithms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomBiddingAlgorithmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customBiddingAlgorithms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CustomBiddingAlgorithmsKey() {
  return ['v2', '/v2/customBiddingAlgorithms', 'POST'] as const
}

export function usePostV2CustomBiddingAlgorithms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.customBiddingAlgorithms.post>[0]
      options?: Parameters<typeof client.v2.customBiddingAlgorithms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomBiddingAlgorithmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.customBiddingAlgorithms.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.customBiddingAlgorithms.post>[0]
        options?: Parameters<typeof client.v2.customBiddingAlgorithms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.customBiddingAlgorithms.post>[0]
            options?: Parameters<typeof client.v2.customBiddingAlgorithms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.customBiddingAlgorithms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdKey(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}', params, keyArgs] as const
}

export function useGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customBiddingAlgorithms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customBiddingAlgorithms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdKey() {
  return ['v2', '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}', 'PATCH'] as const
}

export function usePatchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsKey(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts',
    params,
    keyArgs,
  ] as const
}

export function useGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(params)
          .scripts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(params)
          .scripts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsKey() {
  return ['v2', '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts', 'POST'] as const
}

export function usePostV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']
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
              ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(params)
          .scripts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdKey(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  params2: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts/{customBiddingScriptId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  params2: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdKey(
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
            ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(params)
          .scripts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customBiddingAlgorithms>[0],
  params2: Parameters<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdKey(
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
            ReturnType<ReturnType<typeof client.v2.customBiddingAlgorithms>['scripts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customBiddingAlgorithms(params)
          .scripts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomListsKey(options?: Parameters<typeof client.v2.customLists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customLists', keyArgs] as const
}

export function useGetV2CustomLists<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customLists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customLists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customLists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.customLists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomLists<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customLists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.customLists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.customLists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.customLists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomListsCustomListIdKey(
  params: Parameters<typeof client.v2.customLists>[0],
  options?: Parameters<ReturnType<typeof client.v2.customLists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customLists/{customListId}', params, keyArgs] as const
}

export function useGetV2CustomListsCustomListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customLists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customLists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomListsCustomListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customLists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomListsCustomListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customLists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customLists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomListsCustomListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customLists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customLists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2FirstAndThirdPartyAudiencesKey(
  options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/firstAndThirdPartyAudiences', keyArgs] as const
}

export function useGetV2FirstAndThirdPartyAudiences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2FirstAndThirdPartyAudiencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.firstAndThirdPartyAudiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2FirstAndThirdPartyAudiences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2FirstAndThirdPartyAudiencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.firstAndThirdPartyAudiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2FirstAndThirdPartyAudiencesKey() {
  return ['v2', '/v2/firstAndThirdPartyAudiences', 'POST'] as const
}

export function usePostV2FirstAndThirdPartyAudiences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[0]
      options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2FirstAndThirdPartyAudiencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.firstAndThirdPartyAudiences.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[0]
        options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[0]
            options?: Parameters<typeof client.v2.firstAndThirdPartyAudiences.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.firstAndThirdPartyAudiences.post(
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

export function getGetV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdKey(
  params: Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0],
  options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/firstAndThirdPartyAudiences/{firstAndThirdPartyAudienceId}',
    params,
    keyArgs,
  ] as const
}

export function useGetV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .firstAndThirdPartyAudiences(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .firstAndThirdPartyAudiences(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdKey() {
  return ['v2', '/v2/firstAndThirdPartyAudiences/{firstAndThirdPartyAudienceId}', 'PATCH'] as const
}

export function usePatchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.firstAndThirdPartyAudiences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.firstAndThirdPartyAudiences>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .firstAndThirdPartyAudiences(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2FloodlightGroupsFloodlightGroupIdKey(
  params: Parameters<typeof client.v2.floodlightGroups>[0],
  options?: Parameters<ReturnType<typeof client.v2.floodlightGroups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/floodlightGroups/{floodlightGroupId}', params, keyArgs] as const
}

export function useGetV2FloodlightGroupsFloodlightGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.floodlightGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.floodlightGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2FloodlightGroupsFloodlightGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.floodlightGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2FloodlightGroupsFloodlightGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.floodlightGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.floodlightGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2FloodlightGroupsFloodlightGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.floodlightGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.floodlightGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2GoogleAudiencesKey(
  options?: Parameters<typeof client.v2.googleAudiences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/googleAudiences', keyArgs] as const
}

export function useGetV2GoogleAudiences<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.googleAudiences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.googleAudiences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.googleAudiences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GoogleAudiencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.googleAudiences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.googleAudiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GoogleAudiences<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.googleAudiences.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.googleAudiences.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.googleAudiences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GoogleAudiencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.googleAudiences.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.googleAudiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2GoogleAudiencesGoogleAudienceIdKey(
  params: Parameters<typeof client.v2.googleAudiences>[0],
  options?: Parameters<ReturnType<typeof client.v2.googleAudiences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/googleAudiences/{googleAudienceId}', params, keyArgs] as const
}

export function useGetV2GoogleAudiencesGoogleAudienceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.googleAudiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.googleAudiences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GoogleAudiencesGoogleAudienceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.googleAudiences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GoogleAudiencesGoogleAudienceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.googleAudiences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.googleAudiences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GoogleAudiencesGoogleAudienceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.googleAudiences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.googleAudiences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2GuaranteedOrdersKey(
  options?: Parameters<typeof client.v2.guaranteedOrders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/guaranteedOrders', keyArgs] as const
}

export function useGetV2GuaranteedOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.guaranteedOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GuaranteedOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.guaranteedOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GuaranteedOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.guaranteedOrders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GuaranteedOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.guaranteedOrders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.guaranteedOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2GuaranteedOrdersKey() {
  return ['v2', '/v2/guaranteedOrders', 'POST'] as const
}

export function usePostV2GuaranteedOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.guaranteedOrders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.guaranteedOrders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.guaranteedOrders.post>[0]
      options?: Parameters<typeof client.v2.guaranteedOrders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2GuaranteedOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.guaranteedOrders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.guaranteedOrders.post>[0]
        options?: Parameters<typeof client.v2.guaranteedOrders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.guaranteedOrders.post>[0]
            options?: Parameters<typeof client.v2.guaranteedOrders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.guaranteedOrders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2GuaranteedOrdersGuaranteedOrderIdKey(
  params: Parameters<typeof client.v2.guaranteedOrders>[0],
  options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/guaranteedOrders/{guaranteedOrderId}', params, keyArgs] as const
}

export function useGetV2GuaranteedOrdersGuaranteedOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.guaranteedOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GuaranteedOrdersGuaranteedOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.guaranteedOrders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GuaranteedOrdersGuaranteedOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.guaranteedOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GuaranteedOrdersGuaranteedOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.guaranteedOrders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2GuaranteedOrdersGuaranteedOrderIdKey() {
  return ['v2', '/v2/guaranteedOrders/{guaranteedOrderId}', 'PATCH'] as const
}

export function usePatchV2GuaranteedOrdersGuaranteedOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.guaranteedOrders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2GuaranteedOrdersGuaranteedOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.guaranteedOrders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.guaranteedOrders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .guaranteedOrders(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InventorySourceGroupsKey(
  options?: Parameters<typeof client.v2.inventorySourceGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventorySourceGroups', keyArgs] as const
}

export function useGetV2InventorySourceGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.inventorySourceGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourceGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventorySourceGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventorySourceGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.inventorySourceGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourceGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.inventorySourceGroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventorySourceGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2InventorySourceGroupsKey() {
  return ['v2', '/v2/inventorySourceGroups', 'POST'] as const
}

export function usePostV2InventorySourceGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySourceGroups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.inventorySourceGroups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.inventorySourceGroups.post>[0]
      options?: Parameters<typeof client.v2.inventorySourceGroups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InventorySourceGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.inventorySourceGroups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.inventorySourceGroups.post>[0]
        options?: Parameters<typeof client.v2.inventorySourceGroups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.inventorySourceGroups.post>[0]
            options?: Parameters<typeof client.v2.inventorySourceGroups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.inventorySourceGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InventorySourceGroupsInventorySourceGroupIdKey(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventorySourceGroups/{inventorySourceGroupId}', params, keyArgs] as const
}

export function useGetV2InventorySourceGroupsInventorySourceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourceGroupsInventorySourceGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventorySourceGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventorySourceGroupsInventorySourceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourceGroupsInventorySourceGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventorySourceGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2InventorySourceGroupsInventorySourceGroupIdKey() {
  return ['v2', '/v2/inventorySourceGroups/{inventorySourceGroupId}', 'DELETE'] as const
}

export function useDeleteV2InventorySourceGroupsInventorySourceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2InventorySourceGroupsInventorySourceGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.inventorySourceGroups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .inventorySourceGroups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesKey(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources',
    params,
    keyArgs,
  ] as const
}

export function useGetV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesKey(
            params,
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
            ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .inventorySourceGroups(params)
          .assignedInventorySources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesKey(
            params,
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
            ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .inventorySourceGroups(params)
          .assignedInventorySources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesKey() {
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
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
              ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .inventorySourceGroups(params)
          .assignedInventorySources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdKey() {
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources/{assignedInventorySourceId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.inventorySourceGroups>['assignedInventorySources']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .inventorySourceGroups(params)
          .assignedInventorySources(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditKey() {
  return [
    'v2',
    '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources:bulkEdit',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.inventorySourceGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.v2.inventorySourceGroups
              >['assignedInventorySources:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.inventorySourceGroups
              >['assignedInventorySources:bulkEdit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .inventorySourceGroups(params)
          ['assignedInventorySources:bulkEdit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InventorySourcesKey(
  options?: Parameters<typeof client.v2.inventorySources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventorySources', keyArgs] as const
}

export function useGetV2InventorySources<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.inventorySources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.inventorySources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.inventorySources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventorySources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventorySources<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.inventorySources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.inventorySources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.inventorySources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventorySources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2InventorySourcesKey() {
  return ['v2', '/v2/inventorySources', 'POST'] as const
}

export function usePostV2InventorySources<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.inventorySources.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.inventorySources.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.inventorySources.post>[0]
      options?: Parameters<typeof client.v2.inventorySources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InventorySourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.inventorySources.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.inventorySources.post>[0]
        options?: Parameters<typeof client.v2.inventorySources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.inventorySources.post>[0]
            options?: Parameters<typeof client.v2.inventorySources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.inventorySources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InventorySourcesInventorySourceIdKey(
  params: Parameters<typeof client.v2.inventorySources>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventorySources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventorySources/{inventorySourceId}', params, keyArgs] as const
}

export function useGetV2InventorySourcesInventorySourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventorySources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventorySources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourcesInventorySourceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventorySources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InventorySourcesInventorySourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventorySources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.inventorySources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InventorySourcesInventorySourceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.inventorySources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2InventorySourcesInventorySourceIdKey() {
  return ['v2', '/v2/inventorySources/{inventorySourceId}', 'PATCH'] as const
}

export function usePatchV2InventorySourcesInventorySourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventorySources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2InventorySourcesInventorySourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.inventorySources>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.inventorySources>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .inventorySources(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PartnersKey(options?: Parameters<typeof client.v2.partners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/partners', keyArgs] as const
}

export function useGetV2Partners<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.partners.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.partners.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.partners.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.partners.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.partners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Partners<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.partners.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.partners.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.partners.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.partners.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.partners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PartnersPartnerIdKey(params: Parameters<typeof client.v2.partners>[0]) {
  return ['v2', '/v2/partners/{partnerId}', params] as const
}

export function useGetV2PartnersPartnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.partners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.partners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.partners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PartnersPartnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.partners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.partners>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.partners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PartnersPartnerIdChannelsKey(
  params: Parameters<typeof client.v2.partners>[0],
  options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/partners/{partnerId}/channels', params, keyArgs] as const
}

export function useGetV2PartnersPartnerIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.partners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.partners(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PartnersPartnerIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.partners>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdChannelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.partners(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PartnersPartnerIdChannelsKey() {
  return ['v2', '/v2/partners/{partnerId}/channels', 'POST'] as const
}

export function usePostV2PartnersPartnerIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.partners>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PartnersPartnerIdChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.partners>['channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.partners>['channels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .partners(params)
          .channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2PartnersPartnerIdChannelsChannelIdKey() {
  return ['v2', '/v2/partners/{partnerId}/channels/{channelId}', 'PATCH'] as const
}

export function usePatchV2PartnersPartnerIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2PartnersPartnerIdChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.partners>['channels']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .partners(params)
          .channels(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PartnersPartnerIdChannelsChannelIdSitesKey(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/partners/{partnerId}/channels/{channelId}/sites',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2PartnersPartnerIdChannelsChannelIdSites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdChannelsChannelIdSitesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .partners(params)
          .channels(params2)
          .sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PartnersPartnerIdChannelsChannelIdSites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdChannelsChannelIdSitesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .partners(params)
          .channels(params2)
          .sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdKey() {
  return [
    'v2',
    '/v2/partners/{partnerId}/channels/{channelId}/sites/{urlOrAppId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['channels']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .partners(params)
          .channels(params2)
          .sites(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PartnersPartnerIdChannelsChannelIdSitesBulkEditKey() {
  return ['v2', '/v2/partners/{partnerId}/channels/{channelId}/sites:bulkEdit', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PartnersPartnerIdChannelsChannelIdSitesBulkEditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:bulkEdit']['post']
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
                ReturnType<typeof client.v2.partners>['channels']
              >['sites:bulkEdit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.partners>['channels']
              >['sites:bulkEdit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .partners(params)
          .channels(params2)
          ['sites:bulkEdit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PartnersPartnerIdChannelsChannelIdSitesReplaceKey() {
  return ['v2', '/v2/partners/{partnerId}/channels/{channelId}/sites:replace', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PartnersPartnerIdChannelsChannelIdSitesReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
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
              ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.partners>['channels']>['sites:replace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .partners(params)
          .channels(params2)
          ['sites:replace'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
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
              ReturnType<typeof client.v2.partners>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .partners(params)
          .targetingTypes(params2)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions<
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
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.partners>['targetingTypes']
      >['assignedTargetingOptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey(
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
              ReturnType<typeof client.v2.partners>['targetingTypes']
            >['assignedTargetingOptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .partners(params)
          .targetingTypes(params2)
          .assignedTargetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey() {
  return [
    'v2',
    '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v2.partners>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.partners>['targetingTypes']
              >['assignedTargetingOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .partners(params)
          .targetingTypes(params2)
          .assignedTargetingOptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.partners>['targetingTypes']>['assignedTargetingOptions']
  >[0],
) {
  return [
    'v2',
    '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.partners>['targetingTypes']>['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.v2.partners>['targetingTypes']
              >['assignedTargetingOptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .partners(params)
          .targetingTypes(params2)
          .assignedTargetingOptions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId<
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
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.partners>['targetingTypes']>['assignedTargetingOptions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.partners>['targetingTypes']
        >['assignedTargetingOptions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.v2.partners>['targetingTypes']
              >['assignedTargetingOptions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .partners(params)
          .targetingTypes(params2)
          .assignedTargetingOptions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey() {
  return [
    'v2',
    '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.partners>[0],
  params2: Parameters<ReturnType<typeof client.v2.partners>['targetingTypes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.partners>['targetingTypes']>['assignedTargetingOptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .partners(params)
          .targetingTypes(params2)
          .assignedTargetingOptions(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SdfdownloadtasksKey() {
  return ['v2', '/v2/sdfdownloadtasks', 'POST'] as const
}

export function usePostV2Sdfdownloadtasks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sdfdownloadtasks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.sdfdownloadtasks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.sdfdownloadtasks.post>[0]
      options?: Parameters<typeof client.v2.sdfdownloadtasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SdfdownloadtasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.sdfdownloadtasks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.sdfdownloadtasks.post>[0]
        options?: Parameters<typeof client.v2.sdfdownloadtasks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.sdfdownloadtasks.post>[0]
            options?: Parameters<typeof client.v2.sdfdownloadtasks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.sdfdownloadtasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2TargetingTypesTargetingTypeTargetingOptionsKey(
  params: Parameters<typeof client.v2.targetingTypes>[0],
  options?: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/targetingTypes/{targetingType}/targetingOptions', params, keyArgs] as const
}

export function useGetV2TargetingTypesTargetingTypeTargetingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.targetingTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TargetingTypesTargetingTypeTargetingOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .targetingTypes(params)
          .targetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TargetingTypesTargetingTypeTargetingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.targetingTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TargetingTypesTargetingTypeTargetingOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .targetingTypes(params)
          .targetingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdKey(
  params: Parameters<typeof client.v2.targetingTypes>[0],
  params2: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/targetingTypes/{targetingType}/targetingOptions/{targetingOptionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.targetingTypes>[0],
  params2: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdKey(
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
            ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .targetingTypes(params)
          .targetingOptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.targetingTypes>[0],
  params2: Parameters<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdKey(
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
            ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .targetingTypes(params)
          .targetingOptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2TargetingTypesTargetingTypeTargetingOptionsSearchKey() {
  return ['v2', '/v2/targetingTypes/{targetingType}/targetingOptions:search', 'POST'] as const
}

export function usePostV2TargetingTypesTargetingTypeTargetingOptionsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.targetingTypes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TargetingTypesTargetingTypeTargetingOptionsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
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
              ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.targetingTypes>['targetingOptions:search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .targetingTypes(params)
          ['targetingOptions:search'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UsersKey(options?: Parameters<typeof client.v2.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/users', keyArgs] as const
}

export function useGetV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UsersKey() {
  return ['v2', '/v2/users', 'POST'] as const
}

export function usePostV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.users.post>[0]
      options?: Parameters<typeof client.v2.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.users.post>[0]
        options?: Parameters<typeof client.v2.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.users.post>[0]
            options?: Parameters<typeof client.v2.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UsersUserIdKey(params: Parameters<typeof client.v2.users>[0]) {
  return ['v2', '/v2/users/{userId}', params] as const
}

export function useGetV2UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2UsersUserIdKey() {
  return ['v2', '/v2/users/{userId}', 'DELETE'] as const
}

export function useDeleteV2UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2UsersUserIdKey() {
  return ['v2', '/v2/users/{userId}', 'PATCH'] as const
}

export function usePatchV2UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2NameKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}', params] as const
}

export function useGetV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
