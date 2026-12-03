import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getStoregatewayV1StoreGatewayServiceKey() {
  return ['storegateway.v1.StoreGatewayService'] as const
}

export function getPostStoregatewayV1StoreGatewayServiceBlockMetadataKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/BlockMetadata',
    'POST',
  ] as const
}

export function usePostStoregatewayV1StoreGatewayServiceBlockMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoregatewayV1StoreGatewayServiceBlockMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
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
              (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'storegateway.v1.StoreGatewayService'
        ].BlockMetadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoregatewayV1StoreGatewayServiceGetBlockStatsKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/GetBlockStats',
    'POST',
  ] as const
}

export function usePostStoregatewayV1StoreGatewayServiceGetBlockStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoregatewayV1StoreGatewayServiceGetBlockStatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
        >[0]
        options: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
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
              (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'storegateway.v1.StoreGatewayService'
        ].GetBlockStats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoregatewayV1StoreGatewayServiceLabelNamesKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/LabelNames',
    'POST',
  ] as const
}

export function usePostStoregatewayV1StoreGatewayServiceLabelNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoregatewayV1StoreGatewayServiceLabelNamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
        >[0]
        options: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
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
              (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['storegateway.v1.StoreGatewayService'].LabelNames.post(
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

export function getPostStoregatewayV1StoreGatewayServiceLabelValuesKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/LabelValues',
    'POST',
  ] as const
}

export function usePostStoregatewayV1StoreGatewayServiceLabelValues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoregatewayV1StoreGatewayServiceLabelValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
        >[0]
        options: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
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
              (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'storegateway.v1.StoreGatewayService'
        ].LabelValues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoregatewayV1StoreGatewayServiceProfileTypesKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/ProfileTypes',
    'POST',
  ] as const
}

export function usePostStoregatewayV1StoreGatewayServiceProfileTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoregatewayV1StoreGatewayServiceProfileTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
        >[0]
        options: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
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
              (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'storegateway.v1.StoreGatewayService'
        ].ProfileTypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoregatewayV1StoreGatewayServiceSeriesKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/Series',
    'POST',
  ] as const
}

export function usePostStoregatewayV1StoreGatewayServiceSeries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoregatewayV1StoreGatewayServiceSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']
        >[0]
        options: Parameters<
          (typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']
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
              (typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['storegateway.v1.StoreGatewayService'].Series.post(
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
