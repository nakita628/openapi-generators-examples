import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIngesterV1IngesterServiceKey() {
  return ['ingester.v1.IngesterService'] as const
}

export function getPostIngesterV1IngesterServiceBlockMetadataKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/BlockMetadata',
    'POST',
  ] as const
}

export function usePostIngesterV1IngesterServiceBlockMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServiceBlockMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>[0]
        options: Parameters<
          (typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']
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
              (typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].BlockMetadata.post(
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

export function getPostIngesterV1IngesterServiceFlushKey() {
  return ['ingester.v1.IngesterService', '/ingester.v1.IngesterService/Flush', 'POST'] as const
}

export function usePostIngesterV1IngesterServiceFlush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServiceFlushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[0]
        options: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[0]
            options: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].Flush.post(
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

export function getPostIngesterV1IngesterServiceGetBlockStatsKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/GetBlockStats',
    'POST',
  ] as const
}

export function usePostIngesterV1IngesterServiceGetBlockStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>[0]
      options: Parameters<
        (typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServiceGetBlockStatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>[0]
        options: Parameters<
          (typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']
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
              (typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].GetBlockStats.post(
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

export function getPostIngesterV1IngesterServiceGetProfileStatsKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/GetProfileStats',
    'POST',
  ] as const
}

export function usePostIngesterV1IngesterServiceGetProfileStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>[0]
      options: Parameters<
        (typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServiceGetProfileStatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']
        >[0]
        options: Parameters<
          (typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']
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
              (typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].GetProfileStats.post(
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

export function getPostIngesterV1IngesterServiceLabelNamesKey() {
  return ['ingester.v1.IngesterService', '/ingester.v1.IngesterService/LabelNames', 'POST'] as const
}

export function usePostIngesterV1IngesterServiceLabelNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServiceLabelNamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>[0]
        options: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>[1]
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
              (typeof client)['ingester.v1.IngesterService']['LabelNames']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['LabelNames']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].LabelNames.post(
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

export function getPostIngesterV1IngesterServiceLabelValuesKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/LabelValues',
    'POST',
  ] as const
}

export function usePostIngesterV1IngesterServiceLabelValues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServiceLabelValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>[0]
        options: Parameters<
          (typeof client)['ingester.v1.IngesterService']['LabelValues']['post']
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
              (typeof client)['ingester.v1.IngesterService']['LabelValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['LabelValues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].LabelValues.post(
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

export function getPostIngesterV1IngesterServiceProfileTypesKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/ProfileTypes',
    'POST',
  ] as const
}

export function usePostIngesterV1IngesterServiceProfileTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServiceProfileTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>[0]
        options: Parameters<
          (typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']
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
              (typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].ProfileTypes.post(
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

export function getPostIngesterV1IngesterServicePushKey() {
  return ['ingester.v1.IngesterService', '/ingester.v1.IngesterService/Push', 'POST'] as const
}

export function usePostIngesterV1IngesterServicePush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Push']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Push']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServicePushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Push']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[0]
        options: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[0]
            options: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].Push.post(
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

export function getPostIngesterV1IngesterServiceSeriesKey() {
  return ['ingester.v1.IngesterService', '/ingester.v1.IngesterService/Series', 'POST'] as const
}

export function usePostIngesterV1IngesterServiceSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Series']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIngesterV1IngesterServiceSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Series']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[0]
        options: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[0]
            options: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['ingester.v1.IngesterService'].Series.post(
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
