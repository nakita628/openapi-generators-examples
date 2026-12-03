import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApi2Key() {
  return ['api2'] as const
}

export function getGetApi2JsonAnonymizeSourceAnonymizedTokenKey(
  params: Parameters<typeof client.api2.json.anonymize>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.anonymize>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>[0],
) {
  return [
    'api2',
    '/api2/json/anonymize/{source}/{anonymized}/{token}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonAnonymizeSourceAnonymizedToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.anonymize>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.anonymize>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonAnonymizeSourceAnonymizedTokenKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .anonymize(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonAnonymizeSourceAnonymizedToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.anonymize>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.anonymize>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonAnonymizeSourceAnonymizedTokenKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.anonymize>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .anonymize(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonApiKeyInfoKey() {
  return ['api2', '/api2/json/apiKeyInfo'] as const
}

export function useGetApi2JsonApiKeyInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiKeyInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi2JsonApiKeyInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiKeyInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonApiKeyInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiKeyInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi2JsonApiKeyInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api2.json.apiKeyInfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiKeyInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonApiServicesKey() {
  return ['api2', '/api2/json/apiServices'] as const
}

export function useGetApi2JsonApiServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiServices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiServices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiServices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonApiServicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.apiServices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonApiServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiServices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiServices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiServices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonApiServicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.apiServices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonApiStatusKey() {
  return ['api2', '/api2/json/apiStatus'] as const
}

export function useGetApi2JsonApiStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi2JsonApiStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonApiStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi2JsonApiStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api2.json.apiStatus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonApiUsageKey() {
  return ['api2', '/api2/json/apiUsage'] as const
}

export function useGetApi2JsonApiUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiUsage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi2JsonApiUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiUsage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonApiUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiUsage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi2JsonApiUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api2.json.apiUsage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiUsage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonApiUsageHistoryKey() {
  return ['api2', '/api2/json/apiUsageHistory'] as const
}

export function useGetApi2JsonApiUsageHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiUsageHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonApiUsageHistoryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiUsageHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonApiUsageHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiUsageHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonApiUsageHistoryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.apiUsageHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiUsageHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonApiUsageHistoryAggregateKey() {
  return ['api2', '/api2/json/apiUsageHistoryAggregate'] as const
}

export function useGetApi2JsonApiUsageHistoryAggregate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiUsageHistoryAggregate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonApiUsageHistoryAggregateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiUsageHistoryAggregate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonApiUsageHistoryAggregate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.apiUsageHistoryAggregate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonApiUsageHistoryAggregateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.apiUsageHistoryAggregate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.apiUsageHistoryAggregate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullKey(
  params: Parameters<typeof client.api2.json.castegroupIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.castegroupIndianFull>>[0],
) {
  return [
    'api2',
    '/api2/json/castegroupIndianFull/{subDivisionIso31662}/{personalNameFull}',
    params,
    params2,
  ] as const
}

export function useGetApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.castegroupIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.castegroupIndianFull>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .castegroupIndianFull(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.castegroupIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.castegroupIndianFull>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFullKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.castegroupIndianFull>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .castegroupIndianFull(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonCastegroupIndianFullBatchKey() {
  return ['api2', '/api2/json/castegroupIndianFullBatch', 'POST'] as const
}

export function usePostApi2JsonCastegroupIndianFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.castegroupIndianFullBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.castegroupIndianFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonCastegroupIndianFullBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.castegroupIndianFullBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[0]
        options?: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[0]
            options?: Parameters<typeof client.api2.json.castegroupIndianFullBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.castegroupIndianFullBatch.post(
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

export function getGetApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinKey(
  params: Parameters<typeof client.api2.json.chineseNameCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameCandidates>>[0],
) {
  return [
    'api2',
    '/api2/json/chineseNameCandidates/{chineseSurnameLatin}/{chineseGivenNameLatin}',
    params,
    params2,
  ] as const
}

export function useGetApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameCandidates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .chineseNameCandidates(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameCandidates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatinKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameCandidates>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .chineseNameCandidates(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonChineseNameCandidatesBatchKey() {
  return ['api2', '/api2/json/chineseNameCandidatesBatch', 'POST'] as const
}

export function usePostApi2JsonChineseNameCandidatesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[0]
      options?: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonChineseNameCandidatesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[0]
        options?: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[0]
            options?: Parameters<typeof client.api2.json.chineseNameCandidatesBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.chineseNameCandidatesBatch.post(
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

export function getPostApi2JsonChineseNameCandidatesGenderBatchKey() {
  return ['api2', '/api2/json/chineseNameCandidatesGenderBatch', 'POST'] as const
}

export function usePostApi2JsonChineseNameCandidatesGenderBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[0]
      options?: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonChineseNameCandidatesGenderBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[0]
        options?: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[0]
            options?: Parameters<typeof client.api2.json.chineseNameCandidatesGenderBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.chineseNameCandidatesGenderBatch.post(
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

export function getGetApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderKey(
  params: Parameters<typeof client.api2.json.chineseNameGenderCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/chineseNameGenderCandidates/{chineseSurnameLatin}/{chineseGivenNameLatin}/{knownGender}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGender<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameGenderCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderKey(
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
              ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .chineseNameGenderCandidates(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGender<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameGenderCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGenderKey(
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
              ReturnType<ReturnType<typeof client.api2.json.chineseNameGenderCandidates>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .chineseNameGenderCandidates(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameKey(
  params: Parameters<typeof client.api2.json.chineseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>[0],
) {
  return [
    'api2',
    '/api2/json/chineseNameMatch/{chineseSurnameLatin}/{chineseGivenNameLatin}/{chineseName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .chineseNameMatch(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.chineseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.chineseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseNameKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.chineseNameMatch>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .chineseNameMatch(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonChineseNameMatchBatchKey() {
  return ['api2', '/api2/json/chineseNameMatchBatch', 'POST'] as const
}

export function usePostApi2JsonChineseNameMatchBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.chineseNameMatchBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.chineseNameMatchBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[0]
      options?: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonChineseNameMatchBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.chineseNameMatchBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[0]
        options?: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[0]
            options?: Parameters<typeof client.api2.json.chineseNameMatchBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.chineseNameMatchBatch.post(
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

export function getGetApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToKey(
  params: Parameters<typeof client.api2.json.corridor>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.corridor>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.corridor>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/corridor/{countryIso2From}/{firstNameFrom}/{lastNameFrom}/{countryIso2To}/{firstNameTo}/{lastNameTo}',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
  ] as const
}

export function useGetApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameTo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.corridor>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.corridor>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.corridor>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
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
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .corridor(params)(params2)(params3)(params4)(params5)(params6)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameTo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.corridor>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.corridor>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.corridor>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameToKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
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
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.corridor>>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .corridor(params)(params2)(params3)(params4)(params5)(params6)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonCorridorBatchKey() {
  return ['api2', '/api2/json/corridorBatch', 'POST'] as const
}

export function usePostApi2JsonCorridorBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.corridorBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.corridorBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.corridorBatch.post>[0]
      options?: Parameters<typeof client.api2.json.corridorBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonCorridorBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.corridorBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.corridorBatch.post>[0]
        options?: Parameters<typeof client.api2.json.corridorBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.corridorBatch.post>[0]
            options?: Parameters<typeof client.api2.json.corridorBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.corridorBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonCountryPersonalNameFullKey(
  params: Parameters<typeof client.api2.json.country>[0],
) {
  return ['api2', '/api2/json/country/{personalNameFull}', params] as const
}

export function useGetApi2JsonCountryPersonalNameFull<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.country>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.country>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonCountryPersonalNameFullKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.country(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonCountryPersonalNameFull<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.country>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.country>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonCountryPersonalNameFullKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.country>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.country(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonCountryBatchKey() {
  return ['api2', '/api2/json/countryBatch', 'POST'] as const
}

export function usePostApi2JsonCountryBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.countryBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.countryBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.countryBatch.post>[0]
      options?: Parameters<typeof client.api2.json.countryBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonCountryBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.countryBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.countryBatch.post>[0]
        options?: Parameters<typeof client.api2.json.countryBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.countryBatch.post>[0]
            options?: Parameters<typeof client.api2.json.countryBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.countryBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonDiasporaCountryIso2FirstNameLastNameKey(
  params: Parameters<typeof client.api2.json.diaspora>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.diaspora>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>[0],
) {
  return [
    'api2',
    '/api2/json/diaspora/{countryIso2}/{firstName}/{lastName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonDiasporaCountryIso2FirstNameLastName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.diaspora>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.diaspora>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonDiasporaCountryIso2FirstNameLastNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .diaspora(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonDiasporaCountryIso2FirstNameLastName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.diaspora>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.diaspora>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonDiasporaCountryIso2FirstNameLastNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.diaspora>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .diaspora(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonDiasporaBatchKey() {
  return ['api2', '/api2/json/diasporaBatch', 'POST'] as const
}

export function usePostApi2JsonDiasporaBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.diasporaBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.diasporaBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.diasporaBatch.post>[0]
      options?: Parameters<typeof client.api2.json.diasporaBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonDiasporaBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.diasporaBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.diasporaBatch.post>[0]
        options?: Parameters<typeof client.api2.json.diasporaBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.diasporaBatch.post>[0]
            options?: Parameters<typeof client.api2.json.diasporaBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.diasporaBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonGenderFirstNameKey(
  params: Parameters<typeof client.api2.json.gender>[0],
) {
  return ['api2', '/api2/json/gender/{firstName}', params] as const
}

export function useGetApi2JsonGenderFirstName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.gender>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderFirstNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.gender(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderFirstName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.gender>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderFirstNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.gender>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.gender(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonGenderFirstNameLastNameKey(
  params: Parameters<typeof client.api2.json.gender>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.gender>>[0],
) {
  return ['api2', '/api2/json/gender/{firstName}/{lastName}', params, params2] as const
}

export function useGetApi2JsonGenderFirstNameLastName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.gender>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderFirstNameLastNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.gender(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderFirstNameLastName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.gender>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.gender>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderFirstNameLastNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.gender>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.gender(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonGenderBatchKey() {
  return ['api2', '/api2/json/genderBatch', 'POST'] as const
}

export function usePostApi2JsonGenderBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.genderBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.genderBatch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.genderBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonGenderBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.genderBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.genderBatch.post>[0]
        options?: Parameters<typeof client.api2.json.genderBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.genderBatch.post>[0]
            options?: Parameters<typeof client.api2.json.genderBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.genderBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonGenderChineseNameChineseNameKey(
  params: Parameters<typeof client.api2.json.genderChineseName>[0],
) {
  return ['api2', '/api2/json/genderChineseName/{chineseName}', params] as const
}

export function useGetApi2JsonGenderChineseNameChineseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.genderChineseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderChineseNameChineseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.genderChineseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderChineseNameChineseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.genderChineseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderChineseNameChineseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.genderChineseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonGenderChineseNameBatchKey() {
  return ['api2', '/api2/json/genderChineseNameBatch', 'POST'] as const
}

export function usePostApi2JsonGenderChineseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderChineseNameBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderChineseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonGenderChineseNameBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.genderChineseNameBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[0]
        options?: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[0]
            options?: Parameters<typeof client.api2.json.genderChineseNameBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.genderChineseNameBatch.post(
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

export function getGetApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinKey(
  params: Parameters<typeof client.api2.json.genderChineseNamePinyin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>[0],
) {
  return [
    'api2',
    '/api2/json/genderChineseNamePinyin/{chineseSurnameLatin}/{chineseGivenNameLatin}',
    params,
    params2,
  ] as const
}

export function useGetApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseNamePinyin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderChineseNamePinyin(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderChineseNamePinyin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatinKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderChineseNamePinyin>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderChineseNamePinyin(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonGenderChineseNamePinyinBatchKey() {
  return ['api2', '/api2/json/genderChineseNamePinyinBatch', 'POST'] as const
}

export function usePostApi2JsonGenderChineseNamePinyinBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderChineseNamePinyinBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderChineseNamePinyinBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonGenderChineseNamePinyinBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.genderChineseNamePinyinBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[0]
        options?: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[0]
            options?: Parameters<typeof client.api2.json.genderChineseNamePinyinBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.genderChineseNamePinyinBatch.post(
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

export function getGetApi2JsonGenderFullFullNameKey(
  params: Parameters<typeof client.api2.json.genderFull>[0],
) {
  return ['api2', '/api2/json/genderFull/{fullName}', params] as const
}

export function useGetApi2JsonGenderFullFullName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFull>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.genderFull>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderFullFullNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.genderFull(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderFullFullName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFull>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.genderFull>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderFullFullNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderFull>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.genderFull(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonGenderFullBatchKey() {
  return ['api2', '/api2/json/genderFullBatch', 'POST'] as const
}

export function usePostApi2JsonGenderFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderFullBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.genderFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderFullBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonGenderFullBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.genderFullBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.genderFullBatch.post>[0]
        options?: Parameters<typeof client.api2.json.genderFullBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.genderFullBatch.post>[0]
            options?: Parameters<typeof client.api2.json.genderFullBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.genderFullBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonGenderFullGeoFullNameCountryIso2Key(
  params: Parameters<typeof client.api2.json.genderFullGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderFullGeo>>[0],
) {
  return ['api2', '/api2/json/genderFullGeo/{fullName}/{countryIso2}', params, params2] as const
}

export function useGetApi2JsonGenderFullGeoFullNameCountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFullGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderFullGeo>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderFullGeoFullNameCountryIso2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderFullGeo(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderFullGeoFullNameCountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderFullGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderFullGeo>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderFullGeoFullNameCountryIso2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderFullGeo>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderFullGeo(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonGenderFullGeoBatchKey() {
  return ['api2', '/api2/json/genderFullGeoBatch', 'POST'] as const
}

export function usePostApi2JsonGenderFullGeoBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderFullGeoBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderFullGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonGenderFullGeoBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.genderFullGeoBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[0]
        options?: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[0]
            options?: Parameters<typeof client.api2.json.genderFullGeoBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.genderFullGeoBatch.post(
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

export function getGetApi2JsonGenderGeoFirstNameLastNameCountryIso2Key(
  params: Parameters<typeof client.api2.json.genderGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>[0],
) {
  return [
    'api2',
    '/api2/json/genderGeo/{firstName}/{lastName}/{countryIso2}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonGenderGeoFirstNameLastNameCountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderGeoFirstNameLastNameCountryIso2Key(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderGeo(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderGeoFirstNameLastNameCountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderGeoFirstNameLastNameCountryIso2Key(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderGeo>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderGeo(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonGenderGeoBatchKey() {
  return ['api2', '/api2/json/genderGeoBatch', 'POST'] as const
}

export function usePostApi2JsonGenderGeoBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.genderGeoBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.genderGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderGeoBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonGenderGeoBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.genderGeoBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.genderGeoBatch.post>[0]
        options?: Parameters<typeof client.api2.json.genderGeoBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.genderGeoBatch.post>[0]
            options?: Parameters<typeof client.api2.json.genderGeoBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.genderGeoBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameKey(
  params: Parameters<typeof client.api2.json.genderJapaneseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderJapaneseName>>[0],
) {
  return [
    'api2',
    '/api2/json/genderJapaneseName/{japaneseSurname}/{japaneseGivenName}',
    params,
    params2,
  ] as const
}

export function useGetApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderJapaneseName>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderJapaneseName(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.genderJapaneseName>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseName>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderJapaneseName(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonGenderJapaneseNameBatchKey() {
  return ['api2', '/api2/json/genderJapaneseNameBatch', 'POST'] as const
}

export function usePostApi2JsonGenderJapaneseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonGenderJapaneseNameBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[0]
        options?: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[0]
            options?: Parameters<typeof client.api2.json.genderJapaneseNameBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.genderJapaneseNameBatch.post(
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

export function getGetApi2JsonGenderJapaneseNameFullJapaneseNameKey(
  params: Parameters<typeof client.api2.json.genderJapaneseNameFull>[0],
) {
  return ['api2', '/api2/json/genderJapaneseNameFull/{japaneseName}', params] as const
}

export function useGetApi2JsonGenderJapaneseNameFullJapaneseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseNameFull>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderJapaneseNameFullJapaneseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderJapaneseNameFull(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonGenderJapaneseNameFullJapaneseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.genderJapaneseNameFull>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonGenderJapaneseNameFullJapaneseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.genderJapaneseNameFull>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .genderJapaneseNameFull(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonGenderJapaneseNameFullBatchKey() {
  return ['api2', '/api2/json/genderJapaneseNameFullBatch', 'POST'] as const
}

export function usePostApi2JsonGenderJapaneseNameFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameFullBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonGenderJapaneseNameFullBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.genderJapaneseNameFullBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[0]
        options?: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[0]
            options?: Parameters<typeof client.api2.json.genderJapaneseNameFullBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.genderJapaneseNameFullBatch.post(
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

export function getPostApi2JsonJapaneseNameGenderKanjiCandidatesBatchKey() {
  return ['api2', '/api2/json/japaneseNameGenderKanjiCandidatesBatch', 'POST'] as const
}

export function usePostApi2JsonJapaneseNameGenderKanjiCandidatesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>[0]
      options?: Parameters<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonJapaneseNameGenderKanjiCandidatesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>[0]
        options?: Parameters<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post>[0]
            options?: Parameters<
              typeof client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.japaneseNameGenderKanjiCandidatesBatch.post(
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

export function getGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKey(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameKanjiCandidates/{japaneseSurnameLatin}/{japaneseGivenNameLatin}',
    params,
    params2,
  ] as const
}

export function useGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameKanjiCandidates(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameKanjiCandidates(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderKey(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameKanjiCandidates/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{knownGender}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderKey(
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
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameKanjiCandidates(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameKanjiCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGenderKey(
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
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidates>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameKanjiCandidates(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonJapaneseNameKanjiCandidatesBatchKey() {
  return ['api2', '/api2/json/japaneseNameKanjiCandidatesBatch', 'POST'] as const
}

export function usePostApi2JsonJapaneseNameKanjiCandidatesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[0]
      options?: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonJapaneseNameKanjiCandidatesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[0]
        options?: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[0]
            options?: Parameters<typeof client.api2.json.japaneseNameKanjiCandidatesBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.japaneseNameKanjiCandidatesBatch.post(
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

export function getGetApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiKey(
  params: Parameters<typeof client.api2.json.japaneseNameLatinCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameLatinCandidates/{japaneseSurnameKanji}/{japaneseGivenNameKanji}',
    params,
    params2,
  ] as const
}

export function useGetApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanji<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameLatinCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameLatinCandidates(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanji<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameLatinCandidates>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanjiKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api2.json.japaneseNameLatinCandidates>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameLatinCandidates(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonJapaneseNameLatinCandidatesBatchKey() {
  return ['api2', '/api2/json/japaneseNameLatinCandidatesBatch', 'POST'] as const
}

export function usePostApi2JsonJapaneseNameLatinCandidatesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[0]
      options?: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonJapaneseNameLatinCandidatesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[0]
        options?: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[0]
            options?: Parameters<typeof client.api2.json.japaneseNameLatinCandidatesBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.japaneseNameLatinCandidatesBatch.post(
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

export function getGetApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameKey(
  params: Parameters<typeof client.api2.json.japaneseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameMatch/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{japaneseName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameMatch(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatch>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatch>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatch>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameMatch(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonJapaneseNameMatchBatchKey() {
  return ['api2', '/api2/json/japaneseNameMatchBatch', 'POST'] as const
}

export function usePostApi2JsonJapaneseNameMatchBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.japaneseNameMatchBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.japaneseNameMatchBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[0]
      options?: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonJapaneseNameMatchBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.japaneseNameMatchBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[0]
        options?: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[0]
            options?: Parameters<typeof client.api2.json.japaneseNameMatchBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.japaneseNameMatchBatch.post(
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

export function getGetApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameKey(
  params: Parameters<typeof client.api2.json.japaneseNameMatchFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/japaneseNameMatchFeedbackLoop/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{japaneseName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatchFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameKey(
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
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameMatchFeedbackLoop(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.japaneseNameMatchFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseNameKey(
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
              ReturnType<ReturnType<typeof client.api2.json.japaneseNameMatchFeedbackLoop>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .japaneseNameMatchFeedbackLoop(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonLearnableSourceLearnableTokenKey(
  params: Parameters<typeof client.api2.json.learnable>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.learnable>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.learnable>>>[0],
) {
  return [
    'api2',
    '/api2/json/learnable/{source}/{learnable}/{token}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonLearnableSourceLearnableToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.learnable>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.learnable>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.learnable>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonLearnableSourceLearnableTokenKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .learnable(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonLearnableSourceLearnableToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.learnable>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.learnable>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.learnable>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonLearnableSourceLearnableTokenKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.learnable>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .learnable(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonNameTypeProperNounKey(
  params: Parameters<typeof client.api2.json.nameType>[0],
) {
  return ['api2', '/api2/json/nameType/{properNoun}', params] as const
}

export function useGetApi2JsonNameTypeProperNoun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.nameType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonNameTypeProperNounKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.nameType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonNameTypeProperNoun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.nameType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonNameTypeProperNounKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.nameType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.nameType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonNameTypeBatchKey() {
  return ['api2', '/api2/json/nameTypeBatch', 'POST'] as const
}

export function usePostApi2JsonNameTypeBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.nameTypeBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.nameTypeBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.nameTypeBatch.post>[0]
      options?: Parameters<typeof client.api2.json.nameTypeBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonNameTypeBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.nameTypeBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.nameTypeBatch.post>[0]
        options?: Parameters<typeof client.api2.json.nameTypeBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.nameTypeBatch.post>[0]
            options?: Parameters<typeof client.api2.json.nameTypeBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.nameTypeBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonNameTypeGeoProperNounCountryIso2Key(
  params: Parameters<typeof client.api2.json.nameTypeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.nameTypeGeo>>[0],
) {
  return ['api2', '/api2/json/nameTypeGeo/{properNoun}/{countryIso2}', params, params2] as const
}

export function useGetApi2JsonNameTypeGeoProperNounCountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameTypeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.nameTypeGeo>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonNameTypeGeoProperNounCountryIso2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .nameTypeGeo(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonNameTypeGeoProperNounCountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.nameTypeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.nameTypeGeo>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonNameTypeGeoProperNounCountryIso2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.nameTypeGeo>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .nameTypeGeo(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonNameTypeGeoBatchKey() {
  return ['api2', '/api2/json/nameTypeGeoBatch', 'POST'] as const
}

export function usePostApi2JsonNameTypeGeoBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.nameTypeGeoBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.nameTypeGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonNameTypeGeoBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.nameTypeGeoBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[0]
        options?: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[0]
            options?: Parameters<typeof client.api2.json.nameTypeGeoBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.nameTypeGeoBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonOriginFirstNameLastNameKey(
  params: Parameters<typeof client.api2.json.origin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.origin>>[0],
) {
  return ['api2', '/api2/json/origin/{firstName}/{lastName}', params, params2] as const
}

export function useGetApi2JsonOriginFirstNameLastName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.origin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.origin>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonOriginFirstNameLastNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.origin(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonOriginFirstNameLastName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.origin>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.origin>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonOriginFirstNameLastNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.origin>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.origin(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonOriginBatchKey() {
  return ['api2', '/api2/json/originBatch', 'POST'] as const
}

export function usePostApi2JsonOriginBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.originBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.originBatch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.originBatch.post>[0]
      options?: Parameters<typeof client.api2.json.originBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonOriginBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.originBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.originBatch.post>[0]
        options?: Parameters<typeof client.api2.json.originBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.originBatch.post>[0]
            options?: Parameters<typeof client.api2.json.originBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.originBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonParseChineseNameChineseNameKey(
  params: Parameters<typeof client.api2.json.parseChineseName>[0],
) {
  return ['api2', '/api2/json/parseChineseName/{chineseName}', params] as const
}

export function useGetApi2JsonParseChineseNameChineseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseChineseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.parseChineseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonParseChineseNameChineseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.parseChineseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonParseChineseNameChineseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseChineseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.parseChineseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonParseChineseNameChineseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.parseChineseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonParseChineseNameBatchKey() {
  return ['api2', '/api2/json/parseChineseNameBatch', 'POST'] as const
}

export function usePostApi2JsonParseChineseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseChineseNameBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.parseChineseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonParseChineseNameBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.parseChineseNameBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[0]
        options?: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[0]
            options?: Parameters<typeof client.api2.json.parseChineseNameBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.parseChineseNameBatch.post(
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

export function getGetApi2JsonParseJapaneseNameJapaneseNameKey(
  params: Parameters<typeof client.api2.json.parseJapaneseName>[0],
) {
  return ['api2', '/api2/json/parseJapaneseName/{japaneseName}', params] as const
}

export function useGetApi2JsonParseJapaneseNameJapaneseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseJapaneseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonParseJapaneseNameJapaneseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.parseJapaneseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonParseJapaneseNameJapaneseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseJapaneseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonParseJapaneseNameJapaneseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseJapaneseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.parseJapaneseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonParseJapaneseNameBatchKey() {
  return ['api2', '/api2/json/parseJapaneseNameBatch', 'POST'] as const
}

export function usePostApi2JsonParseJapaneseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseJapaneseNameBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.parseJapaneseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonParseJapaneseNameBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.parseJapaneseNameBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[0]
        options?: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[0]
            options?: Parameters<typeof client.api2.json.parseJapaneseNameBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.parseJapaneseNameBatch.post(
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

export function getGetApi2JsonParseNameNameFullKey(
  params: Parameters<typeof client.api2.json.parseName>[0],
) {
  return ['api2', '/api2/json/parseName/{nameFull}', params] as const
}

export function useGetApi2JsonParseNameNameFull<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.parseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonParseNameNameFullKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.parseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonParseNameNameFull<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.parseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonParseNameNameFullKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.parseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.parseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonParseNameNameFullCountryIso2Key(
  params: Parameters<typeof client.api2.json.parseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.parseName>>[0],
) {
  return ['api2', '/api2/json/parseName/{nameFull}/{countryIso2}', params, params2] as const
}

export function useGetApi2JsonParseNameNameFullCountryIso2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.parseName>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonParseNameNameFullCountryIso2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.parseName(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonParseNameNameFullCountryIso2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.parseName>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.parseName>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonParseNameNameFullCountryIso2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.parseName>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.parseName(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonParseNameBatchKey() {
  return ['api2', '/api2/json/parseNameBatch', 'POST'] as const
}

export function usePostApi2JsonParseNameBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.parseNameBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.parseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.parseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.parseNameBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonParseNameBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.parseNameBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.parseNameBatch.post>[0]
        options?: Parameters<typeof client.api2.json.parseNameBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.parseNameBatch.post>[0]
            options?: Parameters<typeof client.api2.json.parseNameBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.parseNameBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi2JsonParseNameGeoBatchKey() {
  return ['api2', '/api2/json/parseNameGeoBatch', 'POST'] as const
}

export function usePostApi2JsonParseNameGeoBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.parseNameGeoBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.parseNameGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonParseNameGeoBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.parseNameGeoBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[0]
        options?: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[0]
            options?: Parameters<typeof client.api2.json.parseNameGeoBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.parseNameGeoBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonPhoneCodeFirstNameLastNamePhoneNumberKey(
  params: Parameters<typeof client.api2.json.phoneCode>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCode>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>[0],
) {
  return [
    'api2',
    '/api2/json/phoneCode/{firstName}/{lastName}/{phoneNumber}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonPhoneCodeFirstNameLastNamePhoneNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCode>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCode>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonPhoneCodeFirstNameLastNamePhoneNumberKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .phoneCode(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonPhoneCodeFirstNameLastNamePhoneNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCode>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCode>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonPhoneCodeFirstNameLastNamePhoneNumberKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCode>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .phoneCode(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonPhoneCodeBatchKey() {
  return ['api2', '/api2/json/phoneCodeBatch', 'POST'] as const
}

export function usePostApi2JsonPhoneCodeBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.phoneCodeBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.phoneCodeBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.phoneCodeBatch.post>[0]
      options?: Parameters<typeof client.api2.json.phoneCodeBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonPhoneCodeBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.phoneCodeBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.phoneCodeBatch.post>[0]
        options?: Parameters<typeof client.api2.json.phoneCodeBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.phoneCodeBatch.post>[0]
            options?: Parameters<typeof client.api2.json.phoneCodeBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.phoneCodeBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2Key(
  params: Parameters<typeof client.api2.json.phoneCodeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>[0],
) {
  return [
    'api2',
    '/api2/json/phoneCodeGeo/{firstName}/{lastName}/{phoneNumber}/{countryIso2}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2Key(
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
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .phoneCodeGeo(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeo>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeo>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2Key(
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
              ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeo>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .phoneCodeGeo(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonPhoneCodeGeoBatchKey() {
  return ['api2', '/api2/json/phoneCodeGeoBatch', 'POST'] as const
}

export function usePostApi2JsonPhoneCodeGeoBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.phoneCodeGeoBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.phoneCodeGeoBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[0]
      options?: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonPhoneCodeGeoBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.phoneCodeGeoBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[0]
        options?: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[0]
            options?: Parameters<typeof client.api2.json.phoneCodeGeoBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.phoneCodeGeoBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2Key(
  params: Parameters<typeof client.api2.json.phoneCodeGeoFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>>
  >[0],
) {
  return [
    'api2',
    '/api2/json/phoneCodeGeoFeedbackLoop/{firstName}/{lastName}/{phoneNumber}/{phoneNumberE164}/{countryIso2}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function useGetApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeoFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
              >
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
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2Key(
            params,
            params2,
            params3,
            params4,
            params5,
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
                ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .phoneCodeGeoFeedbackLoop(params)(params2)(params3)(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.phoneCodeGeoFeedbackLoop>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
              >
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
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2Key(
            params,
            params2,
            params3,
            params4,
            params5,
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
                ReturnType<ReturnType<ReturnType<typeof client.api2.json.phoneCodeGeoFeedbackLoop>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .phoneCodeGeoFeedbackLoop(params)(params2)(params3)(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonPinyinChineseNameChineseNameKey(
  params: Parameters<typeof client.api2.json.pinyinChineseName>[0],
) {
  return ['api2', '/api2/json/pinyinChineseName/{chineseName}', params] as const
}

export function useGetApi2JsonPinyinChineseNameChineseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.pinyinChineseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonPinyinChineseNameChineseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.pinyinChineseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonPinyinChineseNameChineseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.pinyinChineseName>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonPinyinChineseNameChineseNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.pinyinChineseName>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.pinyinChineseName(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonPinyinChineseNameBatchKey() {
  return ['api2', '/api2/json/pinyinChineseNameBatch', 'POST'] as const
}

export function usePostApi2JsonPinyinChineseNameBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.pinyinChineseNameBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.pinyinChineseNameBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[0]
      options?: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonPinyinChineseNameBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.pinyinChineseNameBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[0]
        options?: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[0]
            options?: Parameters<typeof client.api2.json.pinyinChineseNameBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.pinyinChineseNameBatch.post(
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

export function getGetApi2JsonRegionsKey() {
  return ['api2', '/api2/json/regions'] as const
}

export function useGetApi2JsonRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.regions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi2JsonRegionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api2.json.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.regions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api2.json.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi2JsonRegionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api2.json.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullKey(
  params: Parameters<typeof client.api2.json.religionFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionFull>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>[0],
) {
  return [
    'api2',
    '/api2/json/religionFull/{countryIso2}/{subDivisionIso31662}/{personalNameFull}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionFull>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .religionFull(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionFull>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFullKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionFull>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .religionFull(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonReligionFullBatchKey() {
  return ['api2', '/api2/json/religionFullBatch', 'POST'] as const
}

export function usePostApi2JsonReligionFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.religionFullBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.religionFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.religionFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.religionFullBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonReligionFullBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.religionFullBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.religionFullBatch.post>[0]
        options?: Parameters<typeof client.api2.json.religionFullBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.religionFullBatch.post>[0]
            options?: Parameters<typeof client.api2.json.religionFullBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.religionFullBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullKey(
  params: Parameters<typeof client.api2.json.religionIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionIndianFull>>[0],
) {
  return [
    'api2',
    '/api2/json/religionIndianFull/{subDivisionIso31662}/{personalNameFull}',
    params,
    params2,
  ] as const
}

export function useGetApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionIndianFull>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .religionIndianFull(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.religionIndianFull>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.religionIndianFull>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFullKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.religionIndianFull>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .religionIndianFull(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonReligionIndianFullBatchKey() {
  return ['api2', '/api2/json/religionIndianFullBatch', 'POST'] as const
}

export function usePostApi2JsonReligionIndianFullBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.religionIndianFullBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.religionIndianFullBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[0]
      options?: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonReligionIndianFullBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.religionIndianFullBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[0]
        options?: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[0]
            options?: Parameters<typeof client.api2.json.religionIndianFullBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.religionIndianFullBatch.post(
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

export function getGetApi2JsonSoftwareVersionKey() {
  return ['api2', '/api2/json/softwareVersion'] as const
}

export function useGetApi2JsonSoftwareVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.softwareVersion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonSoftwareVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.softwareVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonSoftwareVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api2.json.softwareVersion.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonSoftwareVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.softwareVersion.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.softwareVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonSubclassificationCountryIso2FirstNameLastNameKey(
  params: Parameters<typeof client.api2.json.subclassification>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassification>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>[0],
) {
  return [
    'api2',
    '/api2/json/subclassification/{countryIso2}/{firstName}/{lastName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonSubclassificationCountryIso2FirstNameLastName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassification>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassification>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonSubclassificationCountryIso2FirstNameLastNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .subclassification(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonSubclassificationCountryIso2FirstNameLastName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassification>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassification>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonSubclassificationCountryIso2FirstNameLastNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassification>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .subclassification(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonSubclassificationBatchKey() {
  return ['api2', '/api2/json/subclassificationBatch', 'POST'] as const
}

export function usePostApi2JsonSubclassificationBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.subclassificationBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.subclassificationBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.subclassificationBatch.post>[0]
      options?: Parameters<typeof client.api2.json.subclassificationBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonSubclassificationBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.subclassificationBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.subclassificationBatch.post>[0]
        options?: Parameters<typeof client.api2.json.subclassificationBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.subclassificationBatch.post>[0]
            options?: Parameters<typeof client.api2.json.subclassificationBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.subclassificationBatch.post(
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

export function getGetApi2JsonSubclassificationIndianFirstNameLastNameKey(
  params: Parameters<typeof client.api2.json.subclassificationIndian>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassificationIndian>>[0],
) {
  return [
    'api2',
    '/api2/json/subclassificationIndian/{firstName}/{lastName}',
    params,
    params2,
  ] as const
}

export function useGetApi2JsonSubclassificationIndianFirstNameLastName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassificationIndian>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassificationIndian>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonSubclassificationIndianFirstNameLastNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .subclassificationIndian(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonSubclassificationIndianFirstNameLastName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.subclassificationIndian>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.subclassificationIndian>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonSubclassificationIndianFirstNameLastNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api2.json.subclassificationIndian>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .subclassificationIndian(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonSubclassificationIndianBatchKey() {
  return ['api2', '/api2/json/subclassificationIndianBatch', 'POST'] as const
}

export function usePostApi2JsonSubclassificationIndianBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.subclassificationIndianBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.subclassificationIndianBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[0]
      options?: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonSubclassificationIndianBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.subclassificationIndianBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[0]
        options?: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[0]
            options?: Parameters<typeof client.api2.json.subclassificationIndianBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.subclassificationIndianBatch.post(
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

export function getGetApi2JsonTaxonomyClassesClassifierNameKey(
  params: Parameters<typeof client.api2.json.taxonomyClasses>[0],
) {
  return ['api2', '/api2/json/taxonomyClasses/{classifierName}', params] as const
}

export function useGetApi2JsonTaxonomyClassesClassifierName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.taxonomyClasses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonTaxonomyClassesClassifierNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.taxonomyClasses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonTaxonomyClassesClassifierName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.taxonomyClasses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonTaxonomyClassesClassifierNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api2.json.taxonomyClasses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json.taxonomyClasses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi2JsonUsRaceEthnicityFirstNameLastNameKey(
  params: Parameters<typeof client.api2.json.usRaceEthnicity>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicity>>[0],
) {
  return ['api2', '/api2/json/usRaceEthnicity/{firstName}/{lastName}', params, params2] as const
}

export function useGetApi2JsonUsRaceEthnicityFirstNameLastName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicity>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicity>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonUsRaceEthnicityFirstNameLastNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .usRaceEthnicity(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonUsRaceEthnicityFirstNameLastName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicity>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicity>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonUsRaceEthnicityFirstNameLastNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicity>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .usRaceEthnicity(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonUsRaceEthnicityBatchKey() {
  return ['api2', '/api2/json/usRaceEthnicityBatch', 'POST'] as const
}

export function usePostApi2JsonUsRaceEthnicityBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.usRaceEthnicityBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.usRaceEthnicityBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[0]
      options?: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonUsRaceEthnicityBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.usRaceEthnicityBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[0]
        options?: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[0]
            options?: Parameters<typeof client.api2.json.usRaceEthnicityBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.usRaceEthnicityBatch.post(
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

export function getGetApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeKey(
  params: Parameters<typeof client.api2.json.usRaceEthnicityZIP5>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>[0],
) {
  return [
    'api2',
    '/api2/json/usRaceEthnicityZIP5/{firstName}/{lastName}/{zip5Code}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5Code<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicityZIP5>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .usRaceEthnicityZIP5(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5Code<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api2.json.usRaceEthnicityZIP5>[0],
  params2: Parameters<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5CodeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api2.json.usRaceEthnicityZIP5>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api2.json
          .usRaceEthnicityZIP5(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi2JsonUsZipRaceEthnicityBatchKey() {
  return ['api2', '/api2/json/usZipRaceEthnicityBatch', 'POST'] as const
}

export function usePostApi2JsonUsZipRaceEthnicityBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api2.json.usZipRaceEthnicityBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api2.json.usZipRaceEthnicityBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[0]
      options?: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi2JsonUsZipRaceEthnicityBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api2.json.usZipRaceEthnicityBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[0]
        options?: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[0]
            options?: Parameters<typeof client.api2.json.usZipRaceEthnicityBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api2.json.usZipRaceEthnicityBatch.post(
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
