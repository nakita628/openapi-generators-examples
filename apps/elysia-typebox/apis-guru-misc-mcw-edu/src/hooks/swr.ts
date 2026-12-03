import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAgrKey() {
  return ['agr'] as const
}

export function getAnnotationsKey() {
  return ['annotations'] as const
}

export function getEnrichmentKey() {
  return ['enrichment'] as const
}

export function getGenesKey() {
  return ['genes'] as const
}

export function getLookupKey() {
  return ['lookup'] as const
}

export function getMapsKey() {
  return ['maps'] as const
}

export function getOntologyKey() {
  return ['ontology'] as const
}

export function getPathwaysKey() {
  return ['pathways'] as const
}

export function getPhenotypeKey() {
  return ['phenotype'] as const
}

export function getQtlsKey() {
  return ['qtls'] as const
}

export function getSslpsKey() {
  return ['sslps'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getStrainsKey() {
  return ['strains'] as const
}

export function getGetAgrAffectedGenomicModelsTaxonIdKey(
  params: Parameters<typeof client.agr.affectedGenomicModels>[0],
) {
  return ['agr', '/agr/affectedGenomicModels/{taxonId}', params] as const
}

export function useGetAgrAffectedGenomicModelsTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.affectedGenomicModels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.affectedGenomicModels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrAffectedGenomicModelsTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.affectedGenomicModels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgrAffectedGenomicModelsTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.affectedGenomicModels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.affectedGenomicModels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrAffectedGenomicModelsTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.affectedGenomicModels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgrAllelesTaxonIdKey(params: Parameters<typeof client.agr.alleles>[0]) {
  return ['agr', '/agr/alleles/{taxonId}', params] as const
}

export function useGetAgrAllelesTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.alleles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.alleles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrAllelesTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.alleles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgrAllelesTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.alleles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.alleles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrAllelesTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.alleles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgrExpressionTaxonIdKey(params: Parameters<typeof client.agr.expression>[0]) {
  return ['agr', '/agr/expression/{taxonId}', params] as const
}

export function useGetAgrExpressionTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.expression>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.expression>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrExpressionTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.expression(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgrExpressionTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.expression>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.expression>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrExpressionTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.expression(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgrPhenotypesTaxonIdKey(params: Parameters<typeof client.agr.phenotypes>[0]) {
  return ['agr', '/agr/phenotypes/{taxonId}', params] as const
}

export function useGetAgrPhenotypesTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.phenotypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.phenotypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrPhenotypesTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.phenotypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgrPhenotypesTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.phenotypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.phenotypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrPhenotypesTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.phenotypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgrVariantsTaxonIdKey(params: Parameters<typeof client.agr.variants>[0]) {
  return ['agr', '/agr/variants/{taxonId}', params] as const
}

export function useGetAgrVariantsTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.variants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.variants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrVariantsTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.variants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgrVariantsTaxonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.variants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr.variants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgrVariantsTaxonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr.variants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgrTaxonIdKey(params: Parameters<typeof client.agr>[0]) {
  return ['agr', '/agr/{taxonId}', params] as const
}

export function useGetAgrTaxonId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAgrTaxonIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgrTaxonId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agr>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAgrTaxonIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agr(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnnotationsIndexKey() {
  return ['annotations', '/annotations/', 'POST'] as const
}

export function usePostAnnotationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.annotations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.annotations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.annotations.post>[0]
      options?: Parameters<typeof client.annotations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnnotationsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.annotations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.annotations.post>[0]
        options?: Parameters<typeof client.annotations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.annotations.post>[0]
            options?: Parameters<typeof client.annotations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.annotations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnnotationsAccIdRgdIdKey(
  params: Parameters<typeof client.annotations.accId>[0],
) {
  return ['annotations', '/annotations/accId/{rgdId}', params] as const
}

export function useGetAnnotationsAccIdRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.accId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.annotations.accId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsAccIdRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.accId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsAccIdRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.accId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.annotations.accId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsAccIdRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.accId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnnotationsCountAccIdIncludeChildrenKey(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
) {
  return ['annotations', '/annotations/count/{accId}/{includeChildren}', params, params2] as const
}

export function useGetAnnotationsCountAccIdIncludeChildren<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsCountAccIdIncludeChildrenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.count(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsCountAccIdIncludeChildren<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsCountAccIdIncludeChildrenKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.count(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenKey(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0],
) {
  return [
    'annotations',
    '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations
          .count(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations
          .count(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeKey(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>[0],
) {
  return [
    'annotations',
    '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}/{objectType}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeKey(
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
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations
          .count(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeKey(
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
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations
          .count(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnnotationsReferenceRefRgdIdKey(
  params: Parameters<typeof client.annotations.reference>[0],
) {
  return ['annotations', '/annotations/reference/{refRgdId}', params] as const
}

export function useGetAnnotationsReferenceRefRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.reference>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.annotations.reference>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsReferenceRefRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.reference(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsReferenceRefRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.reference>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.annotations.reference>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsReferenceRefRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.reference(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnnotationsRgdIdRgdIdKey(
  params: Parameters<typeof client.annotations.rgdId>[0],
) {
  return ['annotations', '/annotations/rgdId/{rgdId}', params] as const
}

export function useGetAnnotationsRgdIdRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.annotations.rgdId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsRgdIdRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.rgdId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsRgdIdRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.annotations.rgdId>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsRgdIdRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.rgdId(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnnotationsRgdIdRgdIdOntologyPrefixKey(
  params: Parameters<typeof client.annotations.rgdId>[0],
  params2: Parameters<ReturnType<typeof client.annotations.rgdId>>[0],
) {
  return ['annotations', '/annotations/rgdId/{rgdId}/{ontologyPrefix}', params, params2] as const
}

export function useGetAnnotationsRgdIdRgdIdOntologyPrefix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  params2: Parameters<ReturnType<typeof client.annotations.rgdId>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsRgdIdRgdIdOntologyPrefixKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.rgdId(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsRgdIdRgdIdOntologyPrefix<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  params2: Parameters<ReturnType<typeof client.annotations.rgdId>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsRgdIdRgdIdOntologyPrefixKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations.rgdId(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnnotationsAccIdRgdIdKey(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
) {
  return ['annotations', '/annotations/{accId}/{rgdId}', params, params2] as const
}

export function useGetAnnotationsAccIdRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsAccIdRgdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsAccIdRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsAccIdRgdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.annotations(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnnotationsAccIdSpeciesTypeKeyIncludeChildrenKey(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations>>>[0],
) {
  return [
    'annotations',
    '/annotations/{accId}/{speciesTypeKey}/{includeChildren}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAnnotationsAccIdSpeciesTypeKeyIncludeChildren<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsAccIdSpeciesTypeKeyIncludeChildrenKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .annotations(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnnotationsAccIdSpeciesTypeKeyIncludeChildren<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.annotations>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnnotationsAccIdSpeciesTypeKeyIncludeChildrenKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .annotations(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnrichmentAnnotatedGenesKey() {
  return ['enrichment', '/enrichment/annotatedGenes', 'POST'] as const
}

export function usePostEnrichmentAnnotatedGenes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.enrichment.annotatedGenes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.enrichment.annotatedGenes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.enrichment.annotatedGenes.post>[0]
      options?: Parameters<typeof client.enrichment.annotatedGenes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnrichmentAnnotatedGenesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.enrichment.annotatedGenes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.enrichment.annotatedGenes.post>[0]
        options?: Parameters<typeof client.enrichment.annotatedGenes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.enrichment.annotatedGenes.post>[0]
            options?: Parameters<typeof client.enrichment.annotatedGenes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enrichment.annotatedGenes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEnrichmentDataKey() {
  return ['enrichment', '/enrichment/data', 'POST'] as const
}

export function usePostEnrichmentData<
  TError = Exclude<Awaited<ReturnType<typeof client.enrichment.data.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.enrichment.data.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.enrichment.data.post>[0]
      options?: Parameters<typeof client.enrichment.data.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnrichmentDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.enrichment.data.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.enrichment.data.post>[0]
        options?: Parameters<typeof client.enrichment.data.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.enrichment.data.post>[0]
            options?: Parameters<typeof client.enrichment.data.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enrichment.data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGenesAffyIdAffyIdSpeciesTypeKeyKey(
  params: Parameters<typeof client.genes.affyId>[0],
  params2: Parameters<ReturnType<typeof client.genes.affyId>>[0],
) {
  return ['genes', '/genes/affyId/{affyId}/{speciesTypeKey}', params, params2] as const
}

export function useGetGenesAffyIdAffyIdSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.affyId>[0],
  params2: Parameters<ReturnType<typeof client.genes.affyId>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAffyIdAffyIdSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.affyId(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesAffyIdAffyIdSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.affyId>[0],
  params2: Parameters<ReturnType<typeof client.genes.affyId>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAffyIdAffyIdSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.affyId(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesAliasAliasSymbolSpeciesTypeKeyKey(
  params: Parameters<typeof client.genes.alias>[0],
  params2: Parameters<ReturnType<typeof client.genes.alias>>[0],
) {
  return ['genes', '/genes/alias/{aliasSymbol}/{speciesTypeKey}', params, params2] as const
}

export function useGetGenesAliasAliasSymbolSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.alias>[0],
  params2: Parameters<ReturnType<typeof client.genes.alias>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.alias>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAliasAliasSymbolSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.alias(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesAliasAliasSymbolSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.alias>[0],
  params2: Parameters<ReturnType<typeof client.genes.alias>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.alias>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAliasAliasSymbolSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.alias(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesAlleleRgdIdKey(params: Parameters<typeof client.genes.allele>[0]) {
  return ['genes', '/genes/allele/{rgdId}', params] as const
}

export function useGetGenesAlleleRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.allele>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.allele>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAlleleRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.allele(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesAlleleRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.allele>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.allele>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAlleleRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.allele(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGenesAnnotationKey() {
  return ['genes', '/genes/annotation', 'POST'] as const
}

export function usePostGenesAnnotation<
  TError = Exclude<Awaited<ReturnType<typeof client.genes.annotation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.genes.annotation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.genes.annotation.post>[0]
      options?: Parameters<typeof client.genes.annotation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenesAnnotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.genes.annotation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.genes.annotation.post>[0]
        options?: Parameters<typeof client.genes.annotation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.genes.annotation.post>[0]
            options?: Parameters<typeof client.genes.annotation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.genes.annotation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGenesAnnotationAccIdKey(
  params: Parameters<typeof client.genes.annotation>[0],
) {
  return ['genes', '/genes/annotation/{accId}', params] as const
}

export function useGetGenesAnnotationAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.annotation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAnnotationAccIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.annotation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesAnnotationAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.annotation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAnnotationAccIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.annotation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesAnnotationAccIdSpeciesTypeKeyKey(
  params: Parameters<typeof client.genes.annotation>[0],
  params2: Parameters<ReturnType<typeof client.genes.annotation>>[0],
) {
  return ['genes', '/genes/annotation/{accId}/{speciesTypeKey}', params, params2] as const
}

export function useGetGenesAnnotationAccIdSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  params2: Parameters<ReturnType<typeof client.genes.annotation>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAnnotationAccIdSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.annotation(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesAnnotationAccIdSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  params2: Parameters<ReturnType<typeof client.genes.annotation>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesAnnotationAccIdSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.annotation(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesKeywordKeywordSpeciesTypeKeyKey(
  params: Parameters<typeof client.genes.keyword>[0],
  params2: Parameters<ReturnType<typeof client.genes.keyword>>[0],
) {
  return ['genes', '/genes/keyword/{keyword}/{speciesTypeKey}', params, params2] as const
}

export function useGetGenesKeywordKeywordSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.keyword>[0],
  params2: Parameters<ReturnType<typeof client.genes.keyword>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesKeywordKeywordSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.keyword(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesKeywordKeywordSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.keyword>[0],
  params2: Parameters<ReturnType<typeof client.genes.keyword>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesKeywordKeywordSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.keyword(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesMapMapKeyKey(params: Parameters<typeof client.genes.map>[0]) {
  return ['genes', '/genes/map/{mapKey}', params] as const
}

export function useGetGenesMapMapKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes.map>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.map>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesMapMapKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.map(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesMapMapKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes.map>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.map>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesMapMapKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.map(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesMappedChrStartStopMapKeyKey(
  params: Parameters<typeof client.genes.mapped>[0],
  params2: Parameters<ReturnType<typeof client.genes.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>[0],
) {
  return [
    'genes',
    '/genes/mapped/{chr}/{start}/{stop}/{mapKey}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetGenesMappedChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.mapped>[0],
  params2: Parameters<ReturnType<typeof client.genes.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesMappedChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes
          .mapped(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesMappedChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.mapped>[0],
  params2: Parameters<ReturnType<typeof client.genes.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesMappedChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes
          .mapped(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGenesOrthologsKey() {
  return ['genes', '/genes/orthologs', 'POST'] as const
}

export function usePostGenesOrthologs<
  TError = Exclude<Awaited<ReturnType<typeof client.genes.orthologs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.genes.orthologs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.genes.orthologs.post>[0]
      options?: Parameters<typeof client.genes.orthologs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenesOrthologsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.genes.orthologs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.genes.orthologs.post>[0]
        options?: Parameters<typeof client.genes.orthologs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.genes.orthologs.post>[0]
            options?: Parameters<typeof client.genes.orthologs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.genes.orthologs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGenesOrthologsRgdIdKey(params: Parameters<typeof client.genes.orthologs>[0]) {
  return ['genes', '/genes/orthologs/{rgdId}', params] as const
}

export function useGetGenesOrthologsRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.orthologs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.orthologs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesOrthologsRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.orthologs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesOrthologsRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.orthologs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.orthologs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesOrthologsRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.orthologs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesRegionChrStartStopMapKeyKey(
  params: Parameters<typeof client.genes.region>[0],
  params2: Parameters<ReturnType<typeof client.genes.region>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes.region>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>[0],
) {
  return [
    'genes',
    '/genes/region/{chr}/{start}/{stop}/{mapKey}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetGenesRegionChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.region>[0],
  params2: Parameters<ReturnType<typeof client.genes.region>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes.region>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesRegionChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes
          .region(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesRegionChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.region>[0],
  params2: Parameters<ReturnType<typeof client.genes.region>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes.region>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesRegionChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes
          .region(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesSpeciesSpeciesTypeKeyKey(
  params: Parameters<typeof client.genes.species>[0],
) {
  return ['genes', '/genes/species/{speciesTypeKey}', params] as const
}

export function useGetGenesSpeciesSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.species>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.species>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesSpeciesSpeciesTypeKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.species(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesSpeciesSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.species>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes.species>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesSpeciesSpeciesTypeKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes.species(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesChrStartStopMapKeyKey(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>[0],
) {
  return [
    'genes',
    '/genes/{chr}/{start}/{stop}/{mapKey}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetGenesChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .genes(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genes>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .genes(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesRgdIdKey(params: Parameters<typeof client.genes>[0]) {
  return ['genes', '/genes/{rgdId}', params] as const
}

export function useGetGenesRgdId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGenesRgdIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesRgdId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGenesRgdIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenesSymbolSpeciesTypeKeyKey(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
) {
  return ['genes', '/genes/{symbol}/{speciesTypeKey}', params, params2] as const
}

export function useGetGenesSymbolSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesSymbolSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenesSymbolSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.genes>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenesSymbolSpeciesTypeKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genes(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLookupGeneTypesKey() {
  return ['lookup', '/lookup/geneTypes'] as const
}

export function useGetLookupGeneTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lookup.geneTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLookupGeneTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.geneTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupGeneTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lookup.geneTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLookupGeneTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.geneTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapEnsemblGeneKey() {
  return ['lookup', '/lookup/id/map/EnsemblGene', 'POST'] as const
}

export function usePostLookupIdMapEnsemblGene<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblGene.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.EnsemblGene.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[0]
      options?: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapEnsemblGeneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lookup.id.map.EnsemblGene.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[0]
        options?: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[0]
            options?: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.EnsemblGene.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLookupIdMapEnsemblGeneRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.EnsemblGene>[0],
) {
  return ['lookup', '/lookup/id/map/EnsemblGene/{rgdId}', params] as const
}

export function useGetLookupIdMapEnsemblGeneRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblGene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapEnsemblGeneRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.EnsemblGene(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapEnsemblGeneRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblGene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapEnsemblGeneRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.EnsemblGene(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapEnsemblProteinKey() {
  return ['lookup', '/lookup/id/map/EnsemblProtein', 'POST'] as const
}

export function usePostLookupIdMapEnsemblProtein<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblProtein.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.EnsemblProtein.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[0]
      options?: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapEnsemblProteinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lookup.id.map.EnsemblProtein.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[0]
        options?: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[0]
            options?: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.EnsemblProtein.post(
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

export function getGetLookupIdMapEnsemblProteinRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.EnsemblProtein>[0],
) {
  return ['lookup', '/lookup/id/map/EnsemblProtein/{rgdId}', params] as const
}

export function useGetLookupIdMapEnsemblProteinRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblProtein>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapEnsemblProteinRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.EnsemblProtein(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapEnsemblProteinRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblProtein>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapEnsemblProteinRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.EnsemblProtein(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapEnsemblTranscriptKey() {
  return ['lookup', '/lookup/id/map/EnsemblTranscript', 'POST'] as const
}

export function usePostLookupIdMapEnsemblTranscript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblTranscript.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.EnsemblTranscript.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[0]
      options?: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapEnsemblTranscriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lookup.id.map.EnsemblTranscript.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[0]
        options?: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[0]
            options?: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.EnsemblTranscript.post(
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

export function getGetLookupIdMapEnsemblTranscriptRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0],
) {
  return ['lookup', '/lookup/id/map/EnsemblTranscript/{rgdId}', params] as const
}

export function useGetLookupIdMapEnsemblTranscriptRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapEnsemblTranscriptRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map
          .EnsemblTranscript(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapEnsemblTranscriptRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapEnsemblTranscriptRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map
          .EnsemblTranscript(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapGTExKey() {
  return ['lookup', '/lookup/id/map/GTEx', 'POST'] as const
}

export function usePostLookupIdMapGTEx<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.GTEx.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lookup.id.map.GTEx.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.GTEx.post>[0]
      options?: Parameters<typeof client.lookup.id.map.GTEx.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapGTExKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lookup.id.map.GTEx.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.GTEx.post>[0]
        options?: Parameters<typeof client.lookup.id.map.GTEx.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.GTEx.post>[0]
            options?: Parameters<typeof client.lookup.id.map.GTEx.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.GTEx.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLookupIdMapGTExRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.GTEx>[0],
) {
  return ['lookup', '/lookup/id/map/GTEx/{rgdId}', params] as const
}

export function useGetLookupIdMapGTExRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GTEx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GTEx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapGTExRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.GTEx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapGTExRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GTEx>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GTEx>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapGTExRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.GTEx(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapGenBankNucleotideKey() {
  return ['lookup', '/lookup/id/map/GenBankNucleotide', 'POST'] as const
}

export function usePostLookupIdMapGenBankNucleotide<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.GenBankNucleotide.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.GenBankNucleotide.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[0]
      options?: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapGenBankNucleotideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lookup.id.map.GenBankNucleotide.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[0]
        options?: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[0]
            options?: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.GenBankNucleotide.post(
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

export function getGetLookupIdMapGenBankNucleotideRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0],
) {
  return ['lookup', '/lookup/id/map/GenBankNucleotide/{rgdId}', params] as const
}

export function useGetLookupIdMapGenBankNucleotideRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapGenBankNucleotideRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map
          .GenBankNucleotide(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapGenBankNucleotideRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapGenBankNucleotideRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map
          .GenBankNucleotide(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapGenBankProteinKey() {
  return ['lookup', '/lookup/id/map/GenBankProtein', 'POST'] as const
}

export function usePostLookupIdMapGenBankProtein<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.GenBankProtein.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.GenBankProtein.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[0]
      options?: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapGenBankProteinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lookup.id.map.GenBankProtein.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[0]
        options?: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[0]
            options?: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.GenBankProtein.post(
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

export function getGetLookupIdMapGenBankProteinRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.GenBankProtein>[0],
) {
  return ['lookup', '/lookup/id/map/GenBankProtein/{rgdId}', params] as const
}

export function useGetLookupIdMapGenBankProteinRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankProtein>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapGenBankProteinRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.GenBankProtein(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapGenBankProteinRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankProtein>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapGenBankProteinRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.GenBankProtein(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapHGNCKey() {
  return ['lookup', '/lookup/id/map/HGNC', 'POST'] as const
}

export function usePostLookupIdMapHGNC<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.HGNC.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lookup.id.map.HGNC.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.HGNC.post>[0]
      options?: Parameters<typeof client.lookup.id.map.HGNC.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapHGNCKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lookup.id.map.HGNC.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.HGNC.post>[0]
        options?: Parameters<typeof client.lookup.id.map.HGNC.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.HGNC.post>[0]
            options?: Parameters<typeof client.lookup.id.map.HGNC.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.HGNC.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLookupIdMapHGNCRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.HGNC>[0],
) {
  return ['lookup', '/lookup/id/map/HGNC/{rgdId}', params] as const
}

export function useGetLookupIdMapHGNCRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.HGNC>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.HGNC>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapHGNCRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.HGNC(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapHGNCRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.HGNC>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.HGNC>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapHGNCRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.HGNC(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapMGIKey() {
  return ['lookup', '/lookup/id/map/MGI', 'POST'] as const
}

export function usePostLookupIdMapMGI<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.MGI.post>[0]
      options?: Parameters<typeof client.lookup.id.map.MGI.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapMGIKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.MGI.post>[0]
        options?: Parameters<typeof client.lookup.id.map.MGI.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.MGI.post>[0]
            options?: Parameters<typeof client.lookup.id.map.MGI.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.MGI.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLookupIdMapMGIRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.MGI>[0],
) {
  return ['lookup', '/lookup/id/map/MGI/{rgdId}', params] as const
}

export function useGetLookupIdMapMGIRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.MGI>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.MGI>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapMGIRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.MGI(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapMGIRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.MGI>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.MGI>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapMGIRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.MGI(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapNCBIGeneKey() {
  return ['lookup', '/lookup/id/map/NCBIGene', 'POST'] as const
}

export function usePostLookupIdMapNCBIGene<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.NCBIGene.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.NCBIGene.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.NCBIGene.post>[0]
      options?: Parameters<typeof client.lookup.id.map.NCBIGene.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapNCBIGeneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lookup.id.map.NCBIGene.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.NCBIGene.post>[0]
        options?: Parameters<typeof client.lookup.id.map.NCBIGene.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.NCBIGene.post>[0]
            options?: Parameters<typeof client.lookup.id.map.NCBIGene.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.NCBIGene.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLookupIdMapNCBIGeneRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.NCBIGene>[0],
) {
  return ['lookup', '/lookup/id/map/NCBIGene/{rgdId}', params] as const
}

export function useGetLookupIdMapNCBIGeneRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.NCBIGene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapNCBIGeneRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.NCBIGene(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapNCBIGeneRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.NCBIGene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapNCBIGeneRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.NCBIGene(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLookupIdMapUniProtKey() {
  return ['lookup', '/lookup/id/map/UniProt', 'POST'] as const
}

export function usePostLookupIdMapUniProt<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.UniProt.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lookup.id.map.UniProt.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lookup.id.map.UniProt.post>[0]
      options?: Parameters<typeof client.lookup.id.map.UniProt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLookupIdMapUniProtKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.lookup.id.map.UniProt.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lookup.id.map.UniProt.post>[0]
        options?: Parameters<typeof client.lookup.id.map.UniProt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lookup.id.map.UniProt.post>[0]
            options?: Parameters<typeof client.lookup.id.map.UniProt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lookup.id.map.UniProt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLookupIdMapUniProtRgdIdKey(
  params: Parameters<typeof client.lookup.id.map.UniProt>[0],
) {
  return ['lookup', '/lookup/id/map/UniProt/{rgdId}', params] as const
}

export function useGetLookupIdMapUniProtRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.UniProt>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.UniProt>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapUniProtRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.UniProt(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupIdMapUniProtRgdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.UniProt>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.id.map.UniProt>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupIdMapUniProtRgdIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.id.map.UniProt(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLookupMapsSpeciesTypeKeyKey(
  params: Parameters<typeof client.lookup.maps>[0],
) {
  return ['lookup', '/lookup/maps/{speciesTypeKey}', params] as const
}

export function useGetLookupMapsSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.maps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.maps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupMapsSpeciesTypeKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.maps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupMapsSpeciesTypeKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.maps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.maps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupMapsSpeciesTypeKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.maps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLookupSpeciesTypeKeysKey() {
  return ['lookup', '/lookup/speciesTypeKeys'] as const
}

export function useGetLookupSpeciesTypeKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lookup.speciesTypeKeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupSpeciesTypeKeysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.speciesTypeKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupSpeciesTypeKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lookup.speciesTypeKeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupSpeciesTypeKeysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.speciesTypeKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLookupStandardUnitAccIdKey(
  params: Parameters<typeof client.lookup.standardUnit>[0],
) {
  return ['lookup', '/lookup/standardUnit/{accId}', params] as const
}

export function useGetLookupStandardUnitAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.standardUnit>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.standardUnit>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupStandardUnitAccIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.standardUnit(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLookupStandardUnitAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.standardUnit>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lookup.standardUnit>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLookupStandardUnitAccIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lookup.standardUnit(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapsChrChromosomeMapKeyKey(
  params: Parameters<typeof client.maps.chr>[0],
  params2: Parameters<ReturnType<typeof client.maps.chr>>[0],
) {
  return ['maps', '/maps/chr/{chromosome}/{mapKey}', params, params2] as const
}

export function useGetMapsChrChromosomeMapKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.chr>[0],
  params2: Parameters<ReturnType<typeof client.maps.chr>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.chr>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsChrChromosomeMapKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.chr(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapsChrChromosomeMapKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.chr>[0],
  params2: Parameters<ReturnType<typeof client.maps.chr>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.chr>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsChrChromosomeMapKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.chr(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapsChrMapKeyKey(params: Parameters<typeof client.maps.chr>[0]) {
  return ['maps', '/maps/chr/{mapKey}', params] as const
}

export function useGetMapsChrMapKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps.chr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.maps.chr>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsChrMapKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.chr(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapsChrMapKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps.chr>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.maps.chr>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsChrMapKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.chr(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapsSpeciesTypeKeyKey(params: Parameters<typeof client.maps>[0]) {
  return ['maps', '/maps/{speciesTypeKey}', params] as const
}

export function useGetMapsSpeciesTypeKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.maps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsSpeciesTypeKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapsSpeciesTypeKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.maps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsSpeciesTypeKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntologyOntAccIdKey(params: Parameters<typeof client.ontology.ont>[0]) {
  return ['ontology', '/ontology/ont/{accId}', params] as const
}

export function useGetOntologyOntAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.ont>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.ont>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyOntAccIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.ont(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologyOntAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.ont>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.ont>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyOntAccIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.ont(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntologyTermAccId1AccId2Key(
  params: Parameters<typeof client.ontology.term>[0],
  params2: Parameters<ReturnType<typeof client.ontology.term>>[0],
) {
  return ['ontology', '/ontology/term/{accId1}/{accId2}', params, params2] as const
}

export function useGetOntologyTermAccId1AccId2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  params2: Parameters<ReturnType<typeof client.ontology.term>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.term>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermAccId1AccId2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologyTermAccId1AccId2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  params2: Parameters<ReturnType<typeof client.ontology.term>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.term>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermAccId1AccId2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntologyTermAccIdKey(params: Parameters<typeof client.ontology.term>[0]) {
  return ['ontology', '/ontology/term/{accId}', params] as const
}

export function useGetOntologyTermAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermAccIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologyTermAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermAccIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPathwaysDiagramsSearchSearchStringKey(
  params: Parameters<typeof client.pathways.diagrams.search>[0],
) {
  return ['pathways', '/pathways/diagrams/search/{searchString}', params] as const
}

export function useGetPathwaysDiagramsSearchSearchString<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagrams.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pathways.diagrams.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPathwaysDiagramsSearchSearchStringKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pathways.diagrams.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPathwaysDiagramsSearchSearchString<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagrams.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pathways.diagrams.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPathwaysDiagramsSearchSearchStringKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pathways.diagrams.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPathwaysDiagramsForCategoryCategoryKey(
  params: Parameters<typeof client.pathways.diagramsForCategory>[0],
) {
  return ['pathways', '/pathways/diagramsForCategory/{category}', params] as const
}

export function useGetPathwaysDiagramsForCategoryCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagramsForCategory>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pathways.diagramsForCategory>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPathwaysDiagramsForCategoryCategoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pathways.diagramsForCategory(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPathwaysDiagramsForCategoryCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagramsForCategory>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pathways.diagramsForCategory>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPathwaysDiagramsForCategoryCategoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pathways.diagramsForCategory(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringKey(
  params: Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>[0],
) {
  return [
    'phenotype',
    '/phenotype/phenominer/chart/{speciesTypeKey}/{refRgdId}/{termString}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phenotype.phenominer
          .chart(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phenotype.phenominer
          .chart(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhenotypePhenominerChartSpeciesTypeKeyTermStringKey(
  params: Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
) {
  return [
    'phenotype',
    '/phenotype/phenominer/chart/{speciesTypeKey}/{termString}',
    params,
    params2,
  ] as const
}

export function useGetPhenotypePhenominerChartSpeciesTypeKeyTermString<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhenotypePhenominerChartSpeciesTypeKeyTermStringKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phenotype.phenominer
          .chart(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhenotypePhenominerChartSpeciesTypeKeyTermString<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhenotypePhenominerChartSpeciesTypeKeyTermStringKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.phenotype.phenominer
          .chart(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQtlsMappedChrStartStopMapKeyKey(
  params: Parameters<typeof client.qtls.mapped>[0],
  params2: Parameters<ReturnType<typeof client.qtls.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.qtls.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>[0],
) {
  return [
    'qtls',
    '/qtls/mapped/{chr}/{start}/{stop}/{mapKey}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetQtlsMappedChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.qtls.mapped>[0],
  params2: Parameters<ReturnType<typeof client.qtls.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.qtls.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQtlsMappedChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qtls
          .mapped(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQtlsMappedChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.qtls.mapped>[0],
  params2: Parameters<ReturnType<typeof client.qtls.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.qtls.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQtlsMappedChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qtls
          .mapped(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQtlsChrStartStopMapKeyKey(
  params: Parameters<typeof client.qtls>[0],
  params2: Parameters<ReturnType<typeof client.qtls>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.qtls>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>[0],
) {
  return ['qtls', '/qtls/{chr}/{start}/{stop}/{mapKey}', params, params2, params3, params4] as const
}

export function useGetQtlsChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.qtls>[0],
  params2: Parameters<ReturnType<typeof client.qtls>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.qtls>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQtlsChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .qtls(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQtlsChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.qtls>[0],
  params2: Parameters<ReturnType<typeof client.qtls>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.qtls>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQtlsChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .qtls(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQtlsRgdIdKey(params: Parameters<typeof client.qtls>[0]) {
  return ['qtls', '/qtls/{rgdId}', params] as const
}

export function useGetQtlsRgdId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.qtls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.qtls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQtlsRgdIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qtls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQtlsRgdId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.qtls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.qtls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQtlsRgdIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.qtls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSslpsMappedChrStartStopMapKeyKey(
  params: Parameters<typeof client.sslps.mapped>[0],
  params2: Parameters<ReturnType<typeof client.sslps.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sslps.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>[0],
) {
  return [
    'sslps',
    '/sslps/mapped/{chr}/{start}/{stop}/{mapKey}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetSslpsMappedChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslps.mapped>[0],
  params2: Parameters<ReturnType<typeof client.sslps.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sslps.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslpsMappedChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslps
          .mapped(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSslpsMappedChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslps.mapped>[0],
  params2: Parameters<ReturnType<typeof client.sslps.mapped>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.sslps.mapped>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslpsMappedChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslps
          .mapped(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.activeObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.activeObject>>[0],
) {
  return [
    'stats',
    '/stats/count/activeObject/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.activeObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.activeObject>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .activeObject(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.activeObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.activeObject>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .activeObject(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.geneType>>[0],
) {
  return [
    'stats',
    '/stats/count/geneType/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.geneType>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .geneType(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.geneType>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .geneType(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.objectStatus>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectStatus>>[0],
) {
  return [
    'stats',
    '/stats/count/objectStatus/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectStatus>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectStatus>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .objectStatus(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectStatus>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectStatus>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .objectStatus(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.objectWithRefSeq>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithRefSeq>>[0],
) {
  return [
    'stats',
    '/stats/count/objectWithRefSeq/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectWithRefSeq>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithRefSeq>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .objectWithRefSeq(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectWithRefSeq>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithRefSeq>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .objectWithRefSeq(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.objectWithReference>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithReference>>[0],
) {
  return [
    'stats',
    '/stats/count/objectWithReference/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectWithReference>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithReference>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .objectWithReference(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectWithReference>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithReference>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .objectWithReference(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.objectWithXdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithXdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>[0],
) {
  return [
    'stats',
    '/stats/count/objectWithXdb/{speciesTypeKey}/{objectKey}/{dateYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectWithXdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithXdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .objectWithXdb(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectWithXdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithXdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .objectWithXdb(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.proteinInteraction>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.proteinInteraction>>[0],
) {
  return [
    'stats',
    '/stats/count/proteinInteraction/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.proteinInteraction>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.proteinInteraction>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .proteinInteraction(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.proteinInteraction>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.proteinInteraction>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .proteinInteraction(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.qtlInheritanceType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.qtlInheritanceType>>[0],
) {
  return [
    'stats',
    '/stats/count/qtlInheritanceType/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.qtlInheritanceType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.qtlInheritanceType>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .qtlInheritanceType(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.qtlInheritanceType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.qtlInheritanceType>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .qtlInheritanceType(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.retiredObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.retiredObject>>[0],
) {
  return [
    'stats',
    '/stats/count/retiredObject/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.retiredObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.retiredObject>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .retiredObject(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.retiredObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.retiredObject>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .retiredObject(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.strainType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.strainType>>[0],
) {
  return [
    'stats',
    '/stats/count/strainType/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.strainType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.strainType>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .strainType(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.strainType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.strainType>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .strainType(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.withdrawnObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.withdrawnObject>>[0],
) {
  return [
    'stats',
    '/stats/count/withdrawnObject/{speciesTypeKey}/{dateYYYYMMDD}',
    params,
    params2,
  ] as const
}

export function useGetStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.withdrawnObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.withdrawnObject>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .withdrawnObject(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.withdrawnObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.withdrawnObject>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count
          .withdrawnObject(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsCountXdbSpeciesTypeKeyDateYYYYMMDDKey(
  params: Parameters<typeof client.stats.count.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.xdb>>[0],
) {
  return ['stats', '/stats/count/xdb/{speciesTypeKey}/{dateYYYYMMDD}', params, params2] as const
}

export function useGetStatsCountXdbSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.xdb>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountXdbSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count.xdb(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsCountXdbSpeciesTypeKeyDateYYYYMMDD<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.xdb>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsCountXdbSpeciesTypeKeyDateYYYYMMDDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.count.xdb(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.activeObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.activeObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>[0],
) {
  return [
    'stats',
    '/stats/diff/activeObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.activeObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.activeObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .activeObject(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.activeObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.activeObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .activeObject(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.geneType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>[0],
) {
  return [
    'stats',
    '/stats/diff/geneType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.geneType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .geneType(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.geneType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .geneType(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.objectStatus>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectStatus>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>[0],
) {
  return [
    'stats',
    '/stats/diff/objectStatus/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.objectStatus>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectStatus>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .objectStatus(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.objectStatus>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectStatus>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .objectStatus(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.objectWithRefSeq>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithRefSeq>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>[0],
) {
  return [
    'stats',
    '/stats/diff/objectWithRefSeq/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.objectWithRefSeq>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithRefSeq>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .objectWithRefSeq(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.objectWithRefSeq>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithRefSeq>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .objectWithRefSeq(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.objectWithReference>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithReference>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>[0],
) {
  return [
    'stats',
    '/stats/diff/objectWithReference/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.objectWithReference>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithReference>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .objectWithReference(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.objectWithReference>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithReference>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .objectWithReference(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.objectWithXdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithXdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
  >[0],
) {
  return [
    'stats',
    '/stats/diff/objectWithXdb/{speciesTypeKey}/{objectKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.objectWithXdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithXdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .objectWithXdb(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.objectWithXdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.objectWithXdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .objectWithXdb(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.proteinInteraction>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.proteinInteraction>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>[0],
) {
  return [
    'stats',
    '/stats/diff/proteinInteraction/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.proteinInteraction>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.proteinInteraction>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .proteinInteraction(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.proteinInteraction>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.proteinInteraction>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .proteinInteraction(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.qtlInheritanceType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.qtlInheritanceType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>[0],
) {
  return [
    'stats',
    '/stats/diff/qtlInheritanceType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.qtlInheritanceType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.qtlInheritanceType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .qtlInheritanceType(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.qtlInheritanceType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.qtlInheritanceType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .qtlInheritanceType(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.retiredObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.retiredObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>[0],
) {
  return [
    'stats',
    '/stats/diff/retiredObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.retiredObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.retiredObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .retiredObject(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.retiredObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.retiredObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .retiredObject(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.strainType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.strainType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>[0],
) {
  return [
    'stats',
    '/stats/diff/strainType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.strainType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.strainType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .strainType(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.strainType>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.strainType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .strainType(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.withdrawnObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.withdrawnObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>[0],
) {
  return [
    'stats',
    '/stats/diff/withdrawnObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.withdrawnObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.withdrawnObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .withdrawnObject(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.withdrawnObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.withdrawnObject>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .withdrawnObject(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
  params: Parameters<typeof client.stats.diff.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.xdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>[0],
) {
  return [
    'stats',
    '/stats/diff/xdb/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.xdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .xdb(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.diff.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.diff.xdb>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDKey(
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
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.diff
          .xdb(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatsTermAccIdFilterAccIdKey(
  params: Parameters<typeof client.stats.term>[0],
  params2: Parameters<ReturnType<typeof client.stats.term>>[0],
) {
  return ['stats', '/stats/term/{accId}/{filterAccId}', params, params2] as const
}

export function useGetStatsTermAccIdFilterAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.term>[0],
  params2: Parameters<ReturnType<typeof client.stats.term>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.term>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsTermAccIdFilterAccIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.term(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatsTermAccIdFilterAccId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.term>[0],
  params2: Parameters<ReturnType<typeof client.stats.term>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.term>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStatsTermAccIdFilterAccIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.term(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStrainsAllKey() {
  return ['strains', '/strains/all'] as const
}

export function useGetStrainsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.strains.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.strains.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStrainsAllKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.strains.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStrainsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.strains.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.strains.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStrainsAllKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.strains.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStrainsChrStartStopMapKeyKey(
  params: Parameters<typeof client.strains>[0],
  params2: Parameters<ReturnType<typeof client.strains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.strains>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>[0],
) {
  return [
    'strains',
    '/strains/{chr}/{start}/{stop}/{mapKey}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetStrainsChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.strains>[0],
  params2: Parameters<ReturnType<typeof client.strains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.strains>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStrainsChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .strains(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStrainsChrStartStopMapKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.strains>[0],
  params2: Parameters<ReturnType<typeof client.strains>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.strains>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStrainsChrStartStopMapKeyKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .strains(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStrainsRgdIdKey(params: Parameters<typeof client.strains>[0]) {
  return ['strains', '/strains/{rgdId}', params] as const
}

export function useGetStrainsRgdId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.strains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.strains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStrainsRgdIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.strains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStrainsRgdId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.strains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.strains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStrainsRgdIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.strains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
