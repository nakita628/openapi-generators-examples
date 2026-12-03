import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEnmKey() {
  return ['enm'] as const
}

export function getSelectKey() {
  return ['select'] as const
}

export function getGetEnmDbInvestigationKey(
  params: Parameters<typeof client.enm>[0],
  options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/investigation', params, keyArgs] as const
}

export function useGetEnmDbInvestigation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbInvestigationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).investigation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbInvestigation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.enm>['investigation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbInvestigationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['investigation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).investigation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbQueryCompoundTermRepresentationKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['query']['compound']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'enm',
    '/enm/{db}/query/compound/{term}/{representation}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetEnmDbQueryCompoundTermRepresentation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['query']['compound']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbQueryCompoundTermRepresentationKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enm(params)
          .query.compound(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbQueryCompoundTermRepresentation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['query']['compound']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbQueryCompoundTermRepresentationKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.enm>['query']['compound']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enm(params)
          .query.compound(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbQuerySimilarityKey(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/similarity', params, keyArgs] as const
}

export function useGetEnmDbQuerySimilarity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbQuerySimilarityKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).query.similarity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbQuerySimilarity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enm>['query']['similarity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbQuerySimilarityKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['similarity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).query.similarity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbQuerySmartsKey(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/smarts', params, keyArgs] as const
}

export function useGetEnmDbQuerySmarts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbQuerySmartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).query.smarts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbQuerySmarts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enm>['query']['smarts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbQuerySmartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['smarts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).query.smarts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbQueryStudyKey(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/query/study', params, keyArgs] as const
}

export function useGetEnmDbQueryStudy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbQueryStudyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).query.study.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbQueryStudy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enm>['query']['study']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbQueryStudyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['query']['study']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).query.study.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbSubstanceKey(
  params: Parameters<typeof client.enm>[0],
  options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance', params, keyArgs] as const
}

export function useGetEnmDbSubstance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).substance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbSubstance<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.enm>['substance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.enm>['substance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).substance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbSubstanceUuidKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}', params, params2, keyArgs] as const
}

export function useGetEnmDbSubstanceUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).substance(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbSubstanceUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).substance(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbSubstanceUuidCompositionKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}/composition', params, params2, keyArgs] as const
}

export function useGetEnmDbSubstanceUuidComposition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidCompositionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enm(params)
          .substance(params2)
          .composition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbSubstanceUuidComposition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidCompositionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['composition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enm(params)
          .substance(params2)
          .composition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbSubstanceUuidStructuresKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}/structures', params, params2, keyArgs] as const
}

export function useGetEnmDbSubstanceUuidStructures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidStructuresKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enm(params)
          .substance(params2)
          .structures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbSubstanceUuidStructures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidStructuresKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['structures']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enm(params)
          .substance(params2)
          .structures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbSubstanceUuidStudyKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}/study', params, params2, keyArgs] as const
}

export function useGetEnmDbSubstanceUuidStudy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidStudyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).substance(params2).study.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbSubstanceUuidStudy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidStudyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['study']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.enm(params).substance(params2).study.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEnmDbSubstanceUuidStudySummaryKey(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['enm', '/enm/{db}/substance/{uuid}/studySummary', params, params2, keyArgs] as const
}

export function useGetEnmDbSubstanceUuidStudySummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidStudySummaryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enm(params)
          .substance(params2)
          .studySummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnmDbSubstanceUuidStudySummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.enm>[0],
  params2: Parameters<ReturnType<typeof client.enm>['substance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnmDbSubstanceUuidStudySummaryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.enm>['substance']>['studySummary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .enm(params)
          .substance(params2)
          .studySummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSelectKey(options?: Parameters<typeof client.select.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['select', '/select', keyArgs] as const
}

export function useGetSelect<
  TError = Exclude<Awaited<ReturnType<typeof client.select.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.select.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.select.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSelect<
  TError = Exclude<Awaited<ReturnType<typeof client.select.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.select.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSelectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.select.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.select.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSelectKey() {
  return ['select', '/select', 'POST'] as const
}

export function usePostSelect<
  TError = Exclude<Awaited<ReturnType<typeof client.select.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.select.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.select.post>[0]
      options?: Parameters<typeof client.select.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSelectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.select.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.select.post>[0]
        options?: Parameters<typeof client.select.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.select.post>[0]
            options?: Parameters<typeof client.select.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.select.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
