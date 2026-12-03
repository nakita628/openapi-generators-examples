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

export function getAgrAffectedGenomicModelsTaxonIdQueryKey(
  params: Parameters<typeof client.agr.affectedGenomicModels>[0],
) {
  return ['agr', '/agr/affectedGenomicModels/{taxonId}', params] as const
}

export function getAgrAffectedGenomicModelsTaxonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.affectedGenomicModels>[0],
  options?: Parameters<ReturnType<typeof client.agr.affectedGenomicModels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgrAffectedGenomicModelsTaxonIdQueryKey>
  >({
    queryKey: getAgrAffectedGenomicModelsTaxonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agr
        .affectedGenomicModels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgrAffectedGenomicModelsTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.affectedGenomicModels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrAffectedGenomicModelsTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.affectedGenomicModels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgrAffectedGenomicModelsTaxonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgrAffectedGenomicModelsTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.affectedGenomicModels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrAffectedGenomicModelsTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.affectedGenomicModels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgrAffectedGenomicModelsTaxonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAgrAllelesTaxonIdQueryKey(params: Parameters<typeof client.agr.alleles>[0]) {
  return ['agr', '/agr/alleles/{taxonId}', params] as const
}

export function getAgrAllelesTaxonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.alleles>[0],
  options?: Parameters<ReturnType<typeof client.agr.alleles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgrAllelesTaxonIdQueryKey>
  >({
    queryKey: getAgrAllelesTaxonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agr
        .alleles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgrAllelesTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.alleles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrAllelesTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.alleles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAgrAllelesTaxonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgrAllelesTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.alleles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrAllelesTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.alleles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAgrAllelesTaxonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAgrExpressionTaxonIdQueryKey(
  params: Parameters<typeof client.agr.expression>[0],
) {
  return ['agr', '/agr/expression/{taxonId}', params] as const
}

export function getAgrExpressionTaxonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.expression>[0],
  options?: Parameters<ReturnType<typeof client.agr.expression>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgrExpressionTaxonIdQueryKey>
  >({
    queryKey: getAgrExpressionTaxonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agr
        .expression(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgrExpressionTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.expression>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrExpressionTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.expression>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgrExpressionTaxonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgrExpressionTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.expression>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrExpressionTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.expression>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgrExpressionTaxonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAgrPhenotypesTaxonIdQueryKey(
  params: Parameters<typeof client.agr.phenotypes>[0],
) {
  return ['agr', '/agr/phenotypes/{taxonId}', params] as const
}

export function getAgrPhenotypesTaxonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.phenotypes>[0],
  options?: Parameters<ReturnType<typeof client.agr.phenotypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgrPhenotypesTaxonIdQueryKey>
  >({
    queryKey: getAgrPhenotypesTaxonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agr
        .phenotypes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgrPhenotypesTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.phenotypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrPhenotypesTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.phenotypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgrPhenotypesTaxonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgrPhenotypesTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.phenotypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrPhenotypesTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.phenotypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgrPhenotypesTaxonIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAgrVariantsTaxonIdQueryKey(params: Parameters<typeof client.agr.variants>[0]) {
  return ['agr', '/agr/variants/{taxonId}', params] as const
}

export function getAgrVariantsTaxonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.variants>[0],
  options?: Parameters<ReturnType<typeof client.agr.variants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgrVariantsTaxonIdQueryKey>
  >({
    queryKey: getAgrVariantsTaxonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agr
        .variants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgrVariantsTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.variants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrVariantsTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.variants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAgrVariantsTaxonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgrVariantsTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agr.variants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgrVariantsTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.variants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAgrVariantsTaxonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAgrTaxonIdQueryKey(params: Parameters<typeof client.agr>[0]) {
  return ['agr', '/agr/{taxonId}', params] as const
}

export function getAgrTaxonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agr>[0],
  options?: Parameters<ReturnType<typeof client.agr>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAgrTaxonIdQueryKey>
  >({
    queryKey: getAgrTaxonIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .agr(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgrTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAgrTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAgrTaxonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgrTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAgrTaxonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAgrTaxonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAnnotationsIndexMutationKey() {
  return ['annotations', '/annotations/', 'POST'] as const
}

export function getPostAnnotationsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.annotations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.annotations.post>[0]
      options?: Parameters<typeof client.annotations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnnotationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.annotations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.annotations.post>[0]
          options?: Parameters<typeof client.annotations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnnotationsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnnotationsAccIdRgdIdQueryKey(
  params: Parameters<typeof client.annotations.accId>[0],
) {
  return ['annotations', '/annotations/accId/{rgdId}', params] as const
}

export function getAnnotationsAccIdRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.accId>[0],
  options?: Parameters<ReturnType<typeof client.annotations.accId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
  >({
    queryKey: getAnnotationsAccIdRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotations
        .accId(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsAccIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.accId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.accId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsAccIdRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsAccIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.accId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.accId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsAccIdRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationsCountAccIdIncludeChildrenQueryKey(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
) {
  return ['annotations', '/annotations/count/{accId}/{includeChildren}', params, params2] as const
}

export function getAnnotationsCountAccIdIncludeChildrenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsCountAccIdIncludeChildrenQueryKey>
  >({
    queryKey: getAnnotationsCountAccIdIncludeChildrenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotations
        .count(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsCountAccIdIncludeChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsCountAccIdIncludeChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsCountAccIdIncludeChildrenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsCountAccIdIncludeChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.count>[0],
  params2: Parameters<ReturnType<typeof client.annotations.count>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsCountAccIdIncludeChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsCountAccIdIncludeChildrenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey(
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

export function getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
  >({
    queryKey: getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotations
        .count(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey(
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

export function getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey>
  >({
    queryKey: getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotations
        .count(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationsReferenceRefRgdIdQueryKey(
  params: Parameters<typeof client.annotations.reference>[0],
) {
  return ['annotations', '/annotations/reference/{refRgdId}', params] as const
}

export function getAnnotationsReferenceRefRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.reference>[0],
  options?: Parameters<ReturnType<typeof client.annotations.reference>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsReferenceRefRgdIdQueryKey>
  >({
    queryKey: getAnnotationsReferenceRefRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotations
        .reference(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsReferenceRefRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.reference>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsReferenceRefRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.reference>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsReferenceRefRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsReferenceRefRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.reference>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsReferenceRefRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.reference>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsReferenceRefRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationsRgdIdRgdIdQueryKey(
  params: Parameters<typeof client.annotations.rgdId>[0],
) {
  return ['annotations', '/annotations/rgdId/{rgdId}', params] as const
}

export function getAnnotationsRgdIdRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  options?: Parameters<ReturnType<typeof client.annotations.rgdId>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsRgdIdRgdIdQueryKey>
  >({
    queryKey: getAnnotationsRgdIdRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotations
        .rgdId(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsRgdIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsRgdIdRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.rgdId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsRgdIdRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsRgdIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsRgdIdRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.rgdId>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsRgdIdRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey(
  params: Parameters<typeof client.annotations.rgdId>[0],
  params2: Parameters<ReturnType<typeof client.annotations.rgdId>>[0],
) {
  return ['annotations', '/annotations/rgdId/{rgdId}/{ontologyPrefix}', params, params2] as const
}

export function getAnnotationsRgdIdRgdIdOntologyPrefixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  params2: Parameters<ReturnType<typeof client.annotations.rgdId>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey>
  >({
    queryKey: getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.annotations
        .rgdId(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsRgdIdRgdIdOntologyPrefix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  params2: Parameters<ReturnType<typeof client.annotations.rgdId>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsRgdIdRgdIdOntologyPrefixQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsRgdIdRgdIdOntologyPrefix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations.rgdId>[0],
  params2: Parameters<ReturnType<typeof client.annotations.rgdId>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsRgdIdRgdIdOntologyPrefixQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationsAccIdRgdIdQueryKey(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
) {
  return ['annotations', '/annotations/{accId}/{rgdId}', params, params2] as const
}

export function getAnnotationsAccIdRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.annotations>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
  >({
    queryKey: getAnnotationsAccIdRgdIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .annotations(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsAccIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsAccIdRgdIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsAccIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.annotations>[0],
  params2: Parameters<ReturnType<typeof client.annotations>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsAccIdRgdIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey(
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

export function getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
  >({
    queryKey: getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .annotations(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnnotationsAccIdSpeciesTypeKeyIncludeChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnnotationsAccIdSpeciesTypeKeyIncludeChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEnrichmentAnnotatedGenesMutationKey() {
  return ['enrichment', '/enrichment/annotatedGenes', 'POST'] as const
}

export function getPostEnrichmentAnnotatedGenesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.enrichment.annotatedGenes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.enrichment.annotatedGenes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.enrichment.annotatedGenes.post>[0]
      options?: Parameters<typeof client.enrichment.annotatedGenes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnrichmentAnnotatedGenesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enrichment.annotatedGenes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnrichmentAnnotatedGenes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.enrichment.annotatedGenes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.enrichment.annotatedGenes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.enrichment.annotatedGenes.post>[0]
          options?: Parameters<typeof client.enrichment.annotatedGenes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnrichmentAnnotatedGenesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEnrichmentDataMutationKey() {
  return ['enrichment', '/enrichment/data', 'POST'] as const
}

export function getPostEnrichmentDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.enrichment.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.enrichment.data.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.enrichment.data.post>[0]
      options?: Parameters<typeof client.enrichment.data.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnrichmentDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enrichment.data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnrichmentData<
  TError = Exclude<Awaited<ReturnType<typeof client.enrichment.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.enrichment.data.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.enrichment.data.post>[0]
          options?: Parameters<typeof client.enrichment.data.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnrichmentDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey(
  params: Parameters<typeof client.genes.affyId>[0],
  params2: Parameters<ReturnType<typeof client.genes.affyId>>[0],
) {
  return ['genes', '/genes/affyId/{affyId}/{speciesTypeKey}', params, params2] as const
}

export function getGenesAffyIdAffyIdSpeciesTypeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.affyId>[0],
  params2: Parameters<ReturnType<typeof client.genes.affyId>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey>
  >({
    queryKey: getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .affyId(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesAffyIdAffyIdSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.affyId>[0],
  params2: Parameters<ReturnType<typeof client.genes.affyId>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesAffyIdAffyIdSpeciesTypeKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesAffyIdAffyIdSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.affyId>[0],
  params2: Parameters<ReturnType<typeof client.genes.affyId>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesAffyIdAffyIdSpeciesTypeKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey(
  params: Parameters<typeof client.genes.alias>[0],
  params2: Parameters<ReturnType<typeof client.genes.alias>>[0],
) {
  return ['genes', '/genes/alias/{aliasSymbol}/{speciesTypeKey}', params, params2] as const
}

export function getGenesAliasAliasSymbolSpeciesTypeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.alias>[0],
  params2: Parameters<ReturnType<typeof client.genes.alias>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.genes.alias>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey>
  >({
    queryKey: getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .alias(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesAliasAliasSymbolSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.alias>[0],
  params2: Parameters<ReturnType<typeof client.genes.alias>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.alias>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesAliasAliasSymbolSpeciesTypeKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesAliasAliasSymbolSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.alias>[0],
  params2: Parameters<ReturnType<typeof client.genes.alias>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.alias>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesAliasAliasSymbolSpeciesTypeKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesAlleleRgdIdQueryKey(params: Parameters<typeof client.genes.allele>[0]) {
  return ['genes', '/genes/allele/{rgdId}', params] as const
}

export function getGenesAlleleRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.allele>[0],
  options?: Parameters<ReturnType<typeof client.genes.allele>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesAlleleRgdIdQueryKey>
  >({
    queryKey: getGenesAlleleRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .allele(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesAlleleRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.allele>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAlleleRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.allele>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenesAlleleRgdIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenesAlleleRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.allele>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAlleleRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.allele>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenesAlleleRgdIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGenesAnnotationMutationKey() {
  return ['genes', '/genes/annotation', 'POST'] as const
}

export function getPostGenesAnnotationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.genes.annotation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.genes.annotation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.genes.annotation.post>[0]
      options?: Parameters<typeof client.genes.annotation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenesAnnotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.genes.annotation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGenesAnnotation<
  TError = Exclude<Awaited<ReturnType<typeof client.genes.annotation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.genes.annotation.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.genes.annotation.post>[0]
          options?: Parameters<typeof client.genes.annotation.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGenesAnnotationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGenesAnnotationAccIdQueryKey(
  params: Parameters<typeof client.genes.annotation>[0],
) {
  return ['genes', '/genes/annotation/{accId}', params] as const
}

export function getGenesAnnotationAccIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  options?: Parameters<ReturnType<typeof client.genes.annotation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesAnnotationAccIdQueryKey>
  >({
    queryKey: getGenesAnnotationAccIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .annotation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesAnnotationAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAnnotationAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.annotation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesAnnotationAccIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesAnnotationAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAnnotationAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.annotation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesAnnotationAccIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesAnnotationAccIdSpeciesTypeKeyQueryKey(
  params: Parameters<typeof client.genes.annotation>[0],
  params2: Parameters<ReturnType<typeof client.genes.annotation>>[0],
) {
  return ['genes', '/genes/annotation/{accId}/{speciesTypeKey}', params, params2] as const
}

export function getGenesAnnotationAccIdSpeciesTypeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  params2: Parameters<ReturnType<typeof client.genes.annotation>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesAnnotationAccIdSpeciesTypeKeyQueryKey>
  >({
    queryKey: getGenesAnnotationAccIdSpeciesTypeKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .annotation(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesAnnotationAccIdSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  params2: Parameters<ReturnType<typeof client.genes.annotation>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAnnotationAccIdSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesAnnotationAccIdSpeciesTypeKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesAnnotationAccIdSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.annotation>[0],
  params2: Parameters<ReturnType<typeof client.genes.annotation>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesAnnotationAccIdSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesAnnotationAccIdSpeciesTypeKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesKeywordKeywordSpeciesTypeKeyQueryKey(
  params: Parameters<typeof client.genes.keyword>[0],
  params2: Parameters<ReturnType<typeof client.genes.keyword>>[0],
) {
  return ['genes', '/genes/keyword/{keyword}/{speciesTypeKey}', params, params2] as const
}

export function getGenesKeywordKeywordSpeciesTypeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.keyword>[0],
  params2: Parameters<ReturnType<typeof client.genes.keyword>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesKeywordKeywordSpeciesTypeKeyQueryKey>
  >({
    queryKey: getGenesKeywordKeywordSpeciesTypeKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .keyword(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesKeywordKeywordSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.keyword>[0],
  params2: Parameters<ReturnType<typeof client.genes.keyword>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesKeywordKeywordSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesKeywordKeywordSpeciesTypeKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesKeywordKeywordSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.keyword>[0],
  params2: Parameters<ReturnType<typeof client.genes.keyword>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesKeywordKeywordSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesKeywordKeywordSpeciesTypeKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesMapMapKeyQueryKey(params: Parameters<typeof client.genes.map>[0]) {
  return ['genes', '/genes/map/{mapKey}', params] as const
}

export function getGenesMapMapKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes.map>[0],
  options?: Parameters<ReturnType<typeof client.genes.map>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesMapMapKeyQueryKey>
  >({
    queryKey: getGenesMapMapKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .map(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesMapMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes.map>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesMapMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.map>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenesMapMapKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenesMapMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes.map>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesMapMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.map>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenesMapMapKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGenesMappedChrStartStopMapKeyQueryKey(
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

export function getGenesMappedChrStartStopMapKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesMappedChrStartStopMapKeyQueryKey>
  >({
    queryKey: getGenesMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .mapped(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesMappedChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesMappedChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesMappedChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesMappedChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGenesOrthologsMutationKey() {
  return ['genes', '/genes/orthologs', 'POST'] as const
}

export function getPostGenesOrthologsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.genes.orthologs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.genes.orthologs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.genes.orthologs.post>[0]
      options?: Parameters<typeof client.genes.orthologs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenesOrthologsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.genes.orthologs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGenesOrthologs<
  TError = Exclude<Awaited<ReturnType<typeof client.genes.orthologs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.genes.orthologs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.genes.orthologs.post>[0]
          options?: Parameters<typeof client.genes.orthologs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGenesOrthologsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGenesOrthologsRgdIdQueryKey(
  params: Parameters<typeof client.genes.orthologs>[0],
) {
  return ['genes', '/genes/orthologs/{rgdId}', params] as const
}

export function getGenesOrthologsRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.orthologs>[0],
  options?: Parameters<ReturnType<typeof client.genes.orthologs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesOrthologsRgdIdQueryKey>
  >({
    queryKey: getGenesOrthologsRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .orthologs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesOrthologsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.orthologs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesOrthologsRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.orthologs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesOrthologsRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesOrthologsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.orthologs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesOrthologsRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.orthologs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesOrthologsRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesRegionChrStartStopMapKeyQueryKey(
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

export function getGenesRegionChrStartStopMapKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesRegionChrStartStopMapKeyQueryKey>
  >({
    queryKey: getGenesRegionChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .region(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesRegionChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesRegionChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesRegionChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesRegionChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesRegionChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesRegionChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesSpeciesSpeciesTypeKeyQueryKey(
  params: Parameters<typeof client.genes.species>[0],
) {
  return ['genes', '/genes/species/{speciesTypeKey}', params] as const
}

export function getGenesSpeciesSpeciesTypeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.species>[0],
  options?: Parameters<ReturnType<typeof client.genes.species>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesSpeciesSpeciesTypeKeyQueryKey>
  >({
    queryKey: getGenesSpeciesSpeciesTypeKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genes
        .species(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesSpeciesSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.species>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesSpeciesSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.species>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesSpeciesSpeciesTypeKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesSpeciesSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes.species>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesSpeciesSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.species>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesSpeciesSpeciesTypeKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesChrStartStopMapKeyQueryKey(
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

export function getGenesChrStartStopMapKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesChrStartStopMapKeyQueryKey>
  >({
    queryKey: getGenesChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .genes(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesChrStartStopMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesChrStartStopMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenesRgdIdQueryKey(params: Parameters<typeof client.genes>[0]) {
  return ['genes', '/genes/{rgdId}', params] as const
}

export function getGenesRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes>[0],
  options?: Parameters<ReturnType<typeof client.genes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenesRgdIdQueryKey>
  >({
    queryKey: getGenesRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .genes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenesRgdIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenesRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenesRgdIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGenesSymbolSpeciesTypeKeyQueryKey(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
) {
  return ['genes', '/genes/{symbol}/{speciesTypeKey}', params, params2] as const
}

export function getGenesSymbolSpeciesTypeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.genes>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenesSymbolSpeciesTypeKeyQueryKey>
  >({
    queryKey: getGenesSymbolSpeciesTypeKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .genes(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenesSymbolSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesSymbolSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGenesSymbolSpeciesTypeKeyQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGenesSymbolSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.genes>[0],
  params2: Parameters<ReturnType<typeof client.genes>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenesSymbolSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGenesSymbolSpeciesTypeKeyQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLookupGeneTypesQueryKey() {
  return ['lookup', '/lookup/geneTypes'] as const
}

export function getLookupGeneTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.lookup.geneTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLookupGeneTypesQueryKey>
  >({
    queryKey: getLookupGeneTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.geneTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLookupGeneTypes<
  TData = Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLookupGeneTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lookup.geneTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLookupGeneTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLookupGeneTypes<
  TData = Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLookupGeneTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lookup.geneTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLookupGeneTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLookupIdMapEnsemblGeneMutationKey() {
  return ['lookup', '/lookup/id/map/EnsemblGene', 'POST'] as const
}

export function getPostLookupIdMapEnsemblGeneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblGene.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.EnsemblGene.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[0]
      options?: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapEnsemblGeneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.EnsemblGene.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapEnsemblGene<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblGene.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.EnsemblGene.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[0]
          options?: Parameters<typeof client.lookup.id.map.EnsemblGene.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapEnsemblGeneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLookupIdMapEnsemblGeneRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.EnsemblGene>[0],
) {
  return ['lookup', '/lookup/id/map/EnsemblGene/{rgdId}', params] as const
}

export function getLookupIdMapEnsemblGeneRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblGene>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapEnsemblGeneRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapEnsemblGeneRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .EnsemblGene(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapEnsemblGeneRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblGene>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapEnsemblGeneRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapEnsemblGeneRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapEnsemblGeneRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblGene>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapEnsemblGeneRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapEnsemblGeneRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapEnsemblProteinMutationKey() {
  return ['lookup', '/lookup/id/map/EnsemblProtein', 'POST'] as const
}

export function getPostLookupIdMapEnsemblProteinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblProtein.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.EnsemblProtein.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[0]
      options?: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapEnsemblProteinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.EnsemblProtein.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapEnsemblProtein<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblProtein.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.EnsemblProtein.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[0]
          options?: Parameters<typeof client.lookup.id.map.EnsemblProtein.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapEnsemblProteinMutationOptions<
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

export function getLookupIdMapEnsemblProteinRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.EnsemblProtein>[0],
) {
  return ['lookup', '/lookup/id/map/EnsemblProtein/{rgdId}', params] as const
}

export function getLookupIdMapEnsemblProteinRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblProtein>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapEnsemblProteinRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapEnsemblProteinRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .EnsemblProtein(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapEnsemblProteinRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblProtein>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapEnsemblProteinRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapEnsemblProteinRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapEnsemblProteinRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblProtein>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapEnsemblProteinRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapEnsemblProteinRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapEnsemblTranscriptMutationKey() {
  return ['lookup', '/lookup/id/map/EnsemblTranscript', 'POST'] as const
}

export function getPostLookupIdMapEnsemblTranscriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblTranscript.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.EnsemblTranscript.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[0]
      options?: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapEnsemblTranscriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.EnsemblTranscript.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapEnsemblTranscript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblTranscript.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.EnsemblTranscript.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[0]
          options?: Parameters<typeof client.lookup.id.map.EnsemblTranscript.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapEnsemblTranscriptMutationOptions<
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

export function getLookupIdMapEnsemblTranscriptRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0],
) {
  return ['lookup', '/lookup/id/map/EnsemblTranscript/{rgdId}', params] as const
}

export function getLookupIdMapEnsemblTranscriptRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapEnsemblTranscriptRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapEnsemblTranscriptRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .EnsemblTranscript(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapEnsemblTranscriptRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapEnsemblTranscriptRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapEnsemblTranscriptRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapEnsemblTranscriptRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapEnsemblTranscriptRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapEnsemblTranscriptRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapGTExMutationKey() {
  return ['lookup', '/lookup/id/map/GTEx', 'POST'] as const
}

export function getPostLookupIdMapGTExMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.GTEx.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.id.map.GTEx.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.GTEx.post>[0]
      options?: Parameters<typeof client.lookup.id.map.GTEx.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapGTExMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.GTEx.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapGTEx<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.GTEx.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.GTEx.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.GTEx.post>[0]
          options?: Parameters<typeof client.lookup.id.map.GTEx.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapGTExMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLookupIdMapGTExRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.GTEx>[0],
) {
  return ['lookup', '/lookup/id/map/GTEx/{rgdId}', params] as const
}

export function getLookupIdMapGTExRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GTEx>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.GTEx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapGTExRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapGTExRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .GTEx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapGTExRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GTEx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapGTExRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GTEx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapGTExRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapGTExRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GTEx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapGTExRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GTEx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapGTExRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapGenBankNucleotideMutationKey() {
  return ['lookup', '/lookup/id/map/GenBankNucleotide', 'POST'] as const
}

export function getPostLookupIdMapGenBankNucleotideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.GenBankNucleotide.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.GenBankNucleotide.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[0]
      options?: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapGenBankNucleotideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.GenBankNucleotide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapGenBankNucleotide<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.GenBankNucleotide.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.GenBankNucleotide.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[0]
          options?: Parameters<typeof client.lookup.id.map.GenBankNucleotide.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapGenBankNucleotideMutationOptions<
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

export function getLookupIdMapGenBankNucleotideRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0],
) {
  return ['lookup', '/lookup/id/map/GenBankNucleotide/{rgdId}', params] as const
}

export function getLookupIdMapGenBankNucleotideRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapGenBankNucleotideRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapGenBankNucleotideRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .GenBankNucleotide(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapGenBankNucleotideRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapGenBankNucleotideRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapGenBankNucleotideRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapGenBankNucleotideRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapGenBankNucleotideRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapGenBankNucleotideRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapGenBankProteinMutationKey() {
  return ['lookup', '/lookup/id/map/GenBankProtein', 'POST'] as const
}

export function getPostLookupIdMapGenBankProteinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.GenBankProtein.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.GenBankProtein.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[0]
      options?: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapGenBankProteinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.GenBankProtein.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapGenBankProtein<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.GenBankProtein.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.GenBankProtein.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[0]
          options?: Parameters<typeof client.lookup.id.map.GenBankProtein.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapGenBankProteinMutationOptions<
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

export function getLookupIdMapGenBankProteinRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.GenBankProtein>[0],
) {
  return ['lookup', '/lookup/id/map/GenBankProtein/{rgdId}', params] as const
}

export function getLookupIdMapGenBankProteinRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankProtein>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapGenBankProteinRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapGenBankProteinRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .GenBankProtein(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapGenBankProteinRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankProtein>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapGenBankProteinRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapGenBankProteinRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapGenBankProteinRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.GenBankProtein>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapGenBankProteinRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapGenBankProteinRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapHGNCMutationKey() {
  return ['lookup', '/lookup/id/map/HGNC', 'POST'] as const
}

export function getPostLookupIdMapHGNCMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.HGNC.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.id.map.HGNC.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.HGNC.post>[0]
      options?: Parameters<typeof client.lookup.id.map.HGNC.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapHGNCMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.HGNC.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapHGNC<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.HGNC.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.HGNC.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.HGNC.post>[0]
          options?: Parameters<typeof client.lookup.id.map.HGNC.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapHGNCMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLookupIdMapHGNCRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.HGNC>[0],
) {
  return ['lookup', '/lookup/id/map/HGNC/{rgdId}', params] as const
}

export function getLookupIdMapHGNCRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.HGNC>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.HGNC>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapHGNCRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapHGNCRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .HGNC(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapHGNCRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.HGNC>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapHGNCRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.HGNC>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapHGNCRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapHGNCRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.HGNC>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapHGNCRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.HGNC>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapHGNCRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapMGIMutationKey() {
  return ['lookup', '/lookup/id/map/MGI', 'POST'] as const
}

export function getPostLookupIdMapMGIMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.MGI.post>[0]
      options?: Parameters<typeof client.lookup.id.map.MGI.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapMGIMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.MGI.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapMGI<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.MGI.post>[0]
          options?: Parameters<typeof client.lookup.id.map.MGI.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapMGIMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLookupIdMapMGIRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.MGI>[0],
) {
  return ['lookup', '/lookup/id/map/MGI/{rgdId}', params] as const
}

export function getLookupIdMapMGIRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.MGI>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.MGI>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapMGIRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapMGIRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .MGI(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapMGIRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.MGI>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapMGIRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.MGI>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapMGIRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapMGIRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.MGI>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapMGIRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.MGI>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapMGIRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapNCBIGeneMutationKey() {
  return ['lookup', '/lookup/id/map/NCBIGene', 'POST'] as const
}

export function getPostLookupIdMapNCBIGeneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.NCBIGene.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.lookup.id.map.NCBIGene.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.NCBIGene.post>[0]
      options?: Parameters<typeof client.lookup.id.map.NCBIGene.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapNCBIGeneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.NCBIGene.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapNCBIGene<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.NCBIGene.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.NCBIGene.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.NCBIGene.post>[0]
          options?: Parameters<typeof client.lookup.id.map.NCBIGene.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapNCBIGeneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLookupIdMapNCBIGeneRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.NCBIGene>[0],
) {
  return ['lookup', '/lookup/id/map/NCBIGene/{rgdId}', params] as const
}

export function getLookupIdMapNCBIGeneRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.NCBIGene>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapNCBIGeneRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapNCBIGeneRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .NCBIGene(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapNCBIGeneRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.NCBIGene>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapNCBIGeneRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapNCBIGeneRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapNCBIGeneRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.NCBIGene>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapNCBIGeneRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapNCBIGeneRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLookupIdMapUniProtMutationKey() {
  return ['lookup', '/lookup/id/map/UniProt', 'POST'] as const
}

export function getPostLookupIdMapUniProtMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.UniProt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.id.map.UniProt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lookup.id.map.UniProt.post>[0]
      options?: Parameters<typeof client.lookup.id.map.UniProt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupIdMapUniProtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.id.map.UniProt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLookupIdMapUniProt<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.UniProt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.id.map.UniProt.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.lookup.id.map.UniProt.post>[0]
          options?: Parameters<typeof client.lookup.id.map.UniProt.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLookupIdMapUniProtMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLookupIdMapUniProtRgdIdQueryKey(
  params: Parameters<typeof client.lookup.id.map.UniProt>[0],
) {
  return ['lookup', '/lookup/id/map/UniProt/{rgdId}', params] as const
}

export function getLookupIdMapUniProtRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.UniProt>[0],
  options?: Parameters<ReturnType<typeof client.lookup.id.map.UniProt>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupIdMapUniProtRgdIdQueryKey>
  >({
    queryKey: getLookupIdMapUniProtRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.id.map
        .UniProt(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupIdMapUniProtRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.UniProt>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapUniProtRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.UniProt>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupIdMapUniProtRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupIdMapUniProtRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.id.map.UniProt>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupIdMapUniProtRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.UniProt>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupIdMapUniProtRgdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLookupMapsSpeciesTypeKeyQueryKey(
  params: Parameters<typeof client.lookup.maps>[0],
) {
  return ['lookup', '/lookup/maps/{speciesTypeKey}', params] as const
}

export function getLookupMapsSpeciesTypeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.maps>[0],
  options?: Parameters<ReturnType<typeof client.lookup.maps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupMapsSpeciesTypeKeyQueryKey>
  >({
    queryKey: getLookupMapsSpeciesTypeKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup
        .maps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupMapsSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.maps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupMapsSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.maps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupMapsSpeciesTypeKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupMapsSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.maps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupMapsSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.maps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupMapsSpeciesTypeKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLookupSpeciesTypeKeysQueryKey() {
  return ['lookup', '/lookup/speciesTypeKeys'] as const
}

export function getLookupSpeciesTypeKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>['error'], null>,
>(options?: Parameters<typeof client.lookup.speciesTypeKeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLookupSpeciesTypeKeysQueryKey>
  >({
    queryKey: getLookupSpeciesTypeKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup.speciesTypeKeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLookupSpeciesTypeKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupSpeciesTypeKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lookup.speciesTypeKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLookupSpeciesTypeKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLookupSpeciesTypeKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupSpeciesTypeKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lookup.speciesTypeKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLookupSpeciesTypeKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLookupStandardUnitAccIdQueryKey(
  params: Parameters<typeof client.lookup.standardUnit>[0],
) {
  return ['lookup', '/lookup/standardUnit/{accId}', params] as const
}

export function getLookupStandardUnitAccIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.standardUnit>[0],
  options?: Parameters<ReturnType<typeof client.lookup.standardUnit>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLookupStandardUnitAccIdQueryKey>
  >({
    queryKey: getLookupStandardUnitAccIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lookup
        .standardUnit(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLookupStandardUnitAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.standardUnit>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupStandardUnitAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.standardUnit>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLookupStandardUnitAccIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLookupStandardUnitAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lookup.standardUnit>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLookupStandardUnitAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.standardUnit>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLookupStandardUnitAccIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMapsChrChromosomeMapKeyQueryKey(
  params: Parameters<typeof client.maps.chr>[0],
  params2: Parameters<ReturnType<typeof client.maps.chr>>[0],
) {
  return ['maps', '/maps/chr/{chromosome}/{mapKey}', params, params2] as const
}

export function getMapsChrChromosomeMapKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.chr>[0],
  params2: Parameters<ReturnType<typeof client.maps.chr>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.maps.chr>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapsChrChromosomeMapKeyQueryKey>
  >({
    queryKey: getMapsChrChromosomeMapKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maps
        .chr(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMapsChrChromosomeMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.chr>[0],
  params2: Parameters<ReturnType<typeof client.maps.chr>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsChrChromosomeMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.chr>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMapsChrChromosomeMapKeyQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMapsChrChromosomeMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.chr>[0],
  params2: Parameters<ReturnType<typeof client.maps.chr>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsChrChromosomeMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.chr>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMapsChrChromosomeMapKeyQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMapsChrMapKeyQueryKey(params: Parameters<typeof client.maps.chr>[0]) {
  return ['maps', '/maps/chr/{mapKey}', params] as const
}

export function getMapsChrMapKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps.chr>[0],
  options?: Parameters<ReturnType<typeof client.maps.chr>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapsChrMapKeyQueryKey>
  >({
    queryKey: getMapsChrMapKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maps
        .chr(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMapsChrMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps.chr>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsChrMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps.chr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMapsChrMapKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMapsChrMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps.chr>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsChrMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps.chr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMapsChrMapKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMapsSpeciesTypeKeyQueryKey(params: Parameters<typeof client.maps>[0]) {
  return ['maps', '/maps/{speciesTypeKey}', params] as const
}

export function getMapsSpeciesTypeKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps>[0],
  options?: Parameters<ReturnType<typeof client.maps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMapsSpeciesTypeKeyQueryKey>
  >({
    queryKey: getMapsSpeciesTypeKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .maps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMapsSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMapsSpeciesTypeKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMapsSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.maps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsSpeciesTypeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMapsSpeciesTypeKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOntologyOntAccIdQueryKey(params: Parameters<typeof client.ontology.ont>[0]) {
  return ['ontology', '/ontology/ont/{accId}', params] as const
}

export function getOntologyOntAccIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.ont>[0],
  options?: Parameters<ReturnType<typeof client.ontology.ont>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntologyOntAccIdQueryKey>
  >({
    queryKey: getOntologyOntAccIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .ont(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOntologyOntAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.ont>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOntologyOntAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.ont>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOntologyOntAccIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOntologyOntAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.ont>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOntologyOntAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.ont>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOntologyOntAccIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOntologyTermAccId1AccId2QueryKey(
  params: Parameters<typeof client.ontology.term>[0],
  params2: Parameters<ReturnType<typeof client.ontology.term>>[0],
) {
  return ['ontology', '/ontology/term/{accId1}/{accId2}', params, params2] as const
}

export function getOntologyTermAccId1AccId2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  params2: Parameters<ReturnType<typeof client.ontology.term>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ontology.term>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntologyTermAccId1AccId2QueryKey>
  >({
    queryKey: getOntologyTermAccId1AccId2QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .term(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOntologyTermAccId1AccId2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  params2: Parameters<ReturnType<typeof client.ontology.term>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOntologyTermAccId1AccId2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.term>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOntologyTermAccId1AccId2QueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOntologyTermAccId1AccId2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  params2: Parameters<ReturnType<typeof client.ontology.term>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOntologyTermAccId1AccId2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.term>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOntologyTermAccId1AccId2QueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOntologyTermAccIdQueryKey(params: Parameters<typeof client.ontology.term>[0]) {
  return ['ontology', '/ontology/term/{accId}', params] as const
}

export function getOntologyTermAccIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntologyTermAccIdQueryKey>
  >({
    queryKey: getOntologyTermAccIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .term(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOntologyTermAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOntologyTermAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOntologyTermAccIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOntologyTermAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOntologyTermAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOntologyTermAccIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPathwaysDiagramsSearchSearchStringQueryKey(
  params: Parameters<typeof client.pathways.diagrams.search>[0],
) {
  return ['pathways', '/pathways/diagrams/search/{searchString}', params] as const
}

export function getPathwaysDiagramsSearchSearchStringQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagrams.search>[0],
  options?: Parameters<ReturnType<typeof client.pathways.diagrams.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPathwaysDiagramsSearchSearchStringQueryKey>
  >({
    queryKey: getPathwaysDiagramsSearchSearchStringQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pathways.diagrams
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePathwaysDiagramsSearchSearchString<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagrams.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPathwaysDiagramsSearchSearchStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pathways.diagrams.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPathwaysDiagramsSearchSearchStringQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePathwaysDiagramsSearchSearchString<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagrams.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPathwaysDiagramsSearchSearchStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pathways.diagrams.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPathwaysDiagramsSearchSearchStringQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPathwaysDiagramsForCategoryCategoryQueryKey(
  params: Parameters<typeof client.pathways.diagramsForCategory>[0],
) {
  return ['pathways', '/pathways/diagramsForCategory/{category}', params] as const
}

export function getPathwaysDiagramsForCategoryCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagramsForCategory>[0],
  options?: Parameters<ReturnType<typeof client.pathways.diagramsForCategory>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPathwaysDiagramsForCategoryCategoryQueryKey>
  >({
    queryKey: getPathwaysDiagramsForCategoryCategoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pathways
        .diagramsForCategory(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePathwaysDiagramsForCategoryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagramsForCategory>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPathwaysDiagramsForCategoryCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pathways.diagramsForCategory>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPathwaysDiagramsForCategoryCategoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePathwaysDiagramsForCategoryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pathways.diagramsForCategory>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPathwaysDiagramsForCategoryCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pathways.diagramsForCategory>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPathwaysDiagramsForCategoryCategoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey(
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

export function getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey>
  >({
    queryKey: getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phenotype.phenominer
        .chart(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey(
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

export function getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey>
  >({
    queryKey: getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.phenotype.phenominer
        .chart(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePhenotypePhenominerChartSpeciesTypeKeyTermString<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePhenotypePhenominerChartSpeciesTypeKeyTermString<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQtlsMappedChrStartStopMapKeyQueryKey(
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

export function getQtlsMappedChrStartStopMapKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQtlsMappedChrStartStopMapKeyQueryKey>
  >({
    queryKey: getQtlsMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.qtls
        .mapped(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQtlsMappedChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQtlsMappedChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQtlsMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQtlsMappedChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQtlsMappedChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQtlsMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQtlsChrStartStopMapKeyQueryKey(
  params: Parameters<typeof client.qtls>[0],
  params2: Parameters<ReturnType<typeof client.qtls>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.qtls>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>[0],
) {
  return ['qtls', '/qtls/{chr}/{start}/{stop}/{mapKey}', params, params2, params3, params4] as const
}

export function getQtlsChrStartStopMapKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQtlsChrStartStopMapKeyQueryKey>
  >({
    queryKey: getQtlsChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .qtls(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQtlsChrStartStopMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQtlsChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQtlsChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQtlsChrStartStopMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQtlsChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQtlsChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQtlsRgdIdQueryKey(params: Parameters<typeof client.qtls>[0]) {
  return ['qtls', '/qtls/{rgdId}', params] as const
}

export function getQtlsRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.qtls>[0],
  options?: Parameters<ReturnType<typeof client.qtls>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQtlsRgdIdQueryKey>
  >({
    queryKey: getQtlsRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .qtls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQtlsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.qtls>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQtlsRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.qtls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQtlsRgdIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQtlsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.qtls>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQtlsRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.qtls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQtlsRgdIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSslpsMappedChrStartStopMapKeyQueryKey(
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

export function getSslpsMappedChrStartStopMapKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSslpsMappedChrStartStopMapKeyQueryKey>
  >({
    queryKey: getSslpsMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sslps
        .mapped(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSslpsMappedChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSslpsMappedChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSslpsMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSslpsMappedChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSslpsMappedChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSslpsMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.activeObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.activeObject>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .activeObject(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.geneType>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .geneType(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.geneType>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.geneType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.geneType>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectStatus>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectStatus>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .objectStatus(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectWithRefSeq>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithRefSeq>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .objectWithRefSeq(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.objectWithReference>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.objectWithReference>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .objectWithReference(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .objectWithXdb(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.proteinInteraction>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.proteinInteraction>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .proteinInteraction(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.qtlInheritanceType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.qtlInheritanceType>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .qtlInheritanceType(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.retiredObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.retiredObject>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .retiredObject(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.strainType>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.strainType>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .strainType(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(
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

export function getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.withdrawnObject>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.withdrawnObject>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .withdrawnObject(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: Parameters<typeof client.stats.count.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.xdb>>[0],
) {
  return ['stats', '/stats/count/xdb/{speciesTypeKey}/{dateYYYYMMDD}', params, params2] as const
}

export function getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.xdb>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey>
  >({
    queryKey: getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.count
        .xdb(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCountXdbSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.xdb>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsCountXdbSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.count.xdb>[0],
  params2: Parameters<ReturnType<typeof client.stats.count.xdb>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
  >({
    queryKey: getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .activeObject(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
  >({
    queryKey: getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .geneType(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
  >({
    queryKey: getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .objectStatus(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
    >
  >({
    queryKey: getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .objectWithRefSeq(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
    >
  >({
    queryKey: getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .objectWithReference(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
    >
  >({
    queryKey:
      getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .objectWithXdb(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
    >
  >({
    queryKey: getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .proteinInteraction(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
    >
  >({
    queryKey: getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .qtlInheritanceType(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
  >({
    queryKey: getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .retiredObject(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
  >({
    queryKey: getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .strainType(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
    >
  >({
    queryKey: getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .withdrawnObject(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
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

export function getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>>,
    { error: null }
  >['data'],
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
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
  >({
    queryKey: getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.diff
        .xdb(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsTermAccIdFilterAccIdQueryKey(
  params: Parameters<typeof client.stats.term>[0],
  params2: Parameters<ReturnType<typeof client.stats.term>>[0],
) {
  return ['stats', '/stats/term/{accId}/{filterAccId}', params, params2] as const
}

export function getStatsTermAccIdFilterAccIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.term>[0],
  params2: Parameters<ReturnType<typeof client.stats.term>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.term>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsTermAccIdFilterAccIdQueryKey>
  >({
    queryKey: getStatsTermAccIdFilterAccIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats
        .term(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsTermAccIdFilterAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.term>[0],
  params2: Parameters<ReturnType<typeof client.stats.term>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTermAccIdFilterAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.term>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatsTermAccIdFilterAccIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsTermAccIdFilterAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats.term>[0],
  params2: Parameters<ReturnType<typeof client.stats.term>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsTermAccIdFilterAccIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.term>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsTermAccIdFilterAccIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStrainsAllQueryKey() {
  return ['strains', '/strains/all'] as const
}

export function getStrainsAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strains.all.get>>['error'], null>,
>(options?: Parameters<typeof client.strains.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStrainsAllQueryKey>
  >({
    queryKey: getStrainsAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.strains.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStrainsAll<
  TData = Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strains.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStrainsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.strains.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStrainsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStrainsAll<
  TData = Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strains.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStrainsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.strains.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStrainsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStrainsChrStartStopMapKeyQueryKey(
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

export function getStrainsChrStartStopMapKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStrainsChrStartStopMapKeyQueryKey>
  >({
    queryKey: getStrainsChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .strains(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStrainsChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStrainsChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStrainsChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStrainsChrStartStopMapKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStrainsChrStartStopMapKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStrainsChrStartStopMapKeyQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStrainsRgdIdQueryKey(params: Parameters<typeof client.strains>[0]) {
  return ['strains', '/strains/{rgdId}', params] as const
}

export function getStrainsRgdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.strains>[0],
  options?: Parameters<ReturnType<typeof client.strains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStrainsRgdIdQueryKey>
  >({
    queryKey: getStrainsRgdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .strains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStrainsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.strains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStrainsRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.strains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStrainsRgdIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStrainsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.strains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStrainsRgdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.strains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStrainsRgdIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
