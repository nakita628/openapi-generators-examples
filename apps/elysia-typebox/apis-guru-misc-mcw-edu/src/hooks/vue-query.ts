import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.agr.affectedGenomicModels>[0]>,
) {
  return ['agr', '/agr/affectedGenomicModels/{taxonId}', toValue(params)] as const
}

export function getAgrAffectedGenomicModelsTaxonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.affectedGenomicModels>[0]>,
  options?: Parameters<ReturnType<typeof client.agr.affectedGenomicModels>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgrAffectedGenomicModelsTaxonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agr
        .affectedGenomicModels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agr.affectedGenomicModels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgrAffectedGenomicModelsTaxonIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgrAffectedGenomicModelsTaxonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agr
          .affectedGenomicModels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgrAllelesTaxonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.alleles>[0]>,
) {
  return ['agr', '/agr/alleles/{taxonId}', toValue(params)] as const
}

export function getAgrAllelesTaxonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.alleles>[0]>,
  options?: Parameters<ReturnType<typeof client.agr.alleles>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgrAllelesTaxonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agr
        .alleles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agr.alleles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgrAllelesTaxonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.alleles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgrAllelesTaxonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agr
          .alleles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgrExpressionTaxonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.expression>[0]>,
) {
  return ['agr', '/agr/expression/{taxonId}', toValue(params)] as const
}

export function getAgrExpressionTaxonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.expression>[0]>,
  options?: Parameters<ReturnType<typeof client.agr.expression>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgrExpressionTaxonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agr
        .expression(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agr.expression>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgrExpressionTaxonIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgrExpressionTaxonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agr
          .expression(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgrPhenotypesTaxonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.phenotypes>[0]>,
) {
  return ['agr', '/agr/phenotypes/{taxonId}', toValue(params)] as const
}

export function getAgrPhenotypesTaxonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.phenotypes>[0]>,
  options?: Parameters<ReturnType<typeof client.agr.phenotypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgrPhenotypesTaxonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agr
        .phenotypes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agr.phenotypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgrPhenotypesTaxonIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgrPhenotypesTaxonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agr
          .phenotypes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgrVariantsTaxonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.variants>[0]>,
) {
  return ['agr', '/agr/variants/{taxonId}', toValue(params)] as const
}

export function getAgrVariantsTaxonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agr.variants>[0]>,
  options?: Parameters<ReturnType<typeof client.agr.variants>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgrVariantsTaxonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agr
        .variants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agr.variants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgrVariantsTaxonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.variants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgrVariantsTaxonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agr
          .variants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgrTaxonIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.agr>[0]>) {
  return ['agr', '/agr/{taxonId}', toValue(params)] as const
}

export function getAgrTaxonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agr>[0]>,
  options?: Parameters<ReturnType<typeof client.agr>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgrTaxonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .agr(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAgrTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.agr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgrTaxonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgrTaxonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .agr(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.annotations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.annotations.post>[0]
            options?: Parameters<typeof client.annotations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.accId>[0]>,
) {
  return ['annotations', '/annotations/accId/{rgdId}', toValue(params)] as const
}

export function getAnnotationsAccIdRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.accId>[0]>,
  options?: Parameters<ReturnType<typeof client.annotations.accId>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationsAccIdRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotations
        .accId(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.accId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAnnotationsAccIdRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotations
          .accId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationsCountAccIdIncludeChildrenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
) {
  return [
    'annotations',
    '/annotations/count/{accId}/{includeChildren}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAnnotationsCountAccIdIncludeChildrenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationsCountAccIdIncludeChildrenQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotations
        .count(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsCountAccIdIncludeChildrenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAnnotationsCountAccIdIncludeChildrenQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotations
          .count(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0]>,
) {
  return [
    'annotations',
    '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotations
        .count(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotations
          .count(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>[0]
  >,
) {
  return [
    'annotations',
    '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}/{objectType}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotations
        .count(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.count>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.count>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotations
          .count(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationsReferenceRefRgdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.reference>[0]>,
) {
  return ['annotations', '/annotations/reference/{refRgdId}', toValue(params)] as const
}

export function getAnnotationsReferenceRefRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.reference>[0]>,
  options?: Parameters<ReturnType<typeof client.annotations.reference>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationsReferenceRefRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotations
        .reference(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.reference>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsReferenceRefRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAnnotationsReferenceRefRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotations
          .reference(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationsRgdIdRgdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.rgdId>[0]>,
) {
  return ['annotations', '/annotations/rgdId/{rgdId}', toValue(params)] as const
}

export function getAnnotationsRgdIdRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.rgdId>[0]>,
  options?: Parameters<ReturnType<typeof client.annotations.rgdId>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationsRgdIdRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotations
        .rgdId(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.rgdId>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsRgdIdRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAnnotationsRgdIdRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotations
          .rgdId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.rgdId>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.rgdId>>[0]>,
) {
  return [
    'annotations',
    '/annotations/rgdId/{rgdId}/{ontologyPrefix}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAnnotationsRgdIdRgdIdOntologyPrefixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.rgdId>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.rgdId>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotations
        .rgdId(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations.rgdId>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations.rgdId>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotations
          .rgdId(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationsAccIdRgdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations>>[0]>,
) {
  return ['annotations', '/annotations/{accId}/{rgdId}', toValue(params), toValue(params2)] as const
}

export function getAnnotationsAccIdRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.annotations>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationsAccIdRgdIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .annotations(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAnnotationsAccIdRgdIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .annotations(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations>>>[0]>,
) {
  return [
    'annotations',
    '/annotations/{accId}/{speciesTypeKey}/{includeChildren}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .annotations(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.annotations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.annotations>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.annotations>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .annotations(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.enrichment.data.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.enrichment.data.post>[0]
            options?: Parameters<typeof client.enrichment.data.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.affyId>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.affyId>>[0]>,
) {
  return [
    'genes',
    '/genes/affyId/{affyId}/{speciesTypeKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGenesAffyIdAffyIdSpeciesTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.affyId>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.affyId>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .affyId(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.affyId>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.affyId>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .affyId(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.alias>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.alias>>[0]>,
) {
  return [
    'genes',
    '/genes/alias/{aliasSymbol}/{speciesTypeKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGenesAliasAliasSymbolSpeciesTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.alias>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.alias>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.genes.alias>>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .alias(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.alias>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.alias>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .alias(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesAlleleRgdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.allele>[0]>,
) {
  return ['genes', '/genes/allele/{rgdId}', toValue(params)] as const
}

export function getGenesAlleleRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.allele>[0]>,
  options?: Parameters<ReturnType<typeof client.genes.allele>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesAlleleRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .allele(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.allele>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesAlleleRgdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.allele>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGenesAlleleRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .allele(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.genes.annotation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.genes.annotation.post>[0]
            options?: Parameters<typeof client.genes.annotation.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.annotation>[0]>,
) {
  return ['genes', '/genes/annotation/{accId}', toValue(params)] as const
}

export function getGenesAnnotationAccIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.annotation>[0]>,
  options?: Parameters<ReturnType<typeof client.genes.annotation>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesAnnotationAccIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .annotation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.annotation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesAnnotationAccIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGenesAnnotationAccIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .annotation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesAnnotationAccIdSpeciesTypeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.annotation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.annotation>>[0]>,
) {
  return [
    'genes',
    '/genes/annotation/{accId}/{speciesTypeKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGenesAnnotationAccIdSpeciesTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.annotation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.annotation>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesAnnotationAccIdSpeciesTypeKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .annotation(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.annotation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.annotation>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesAnnotationAccIdSpeciesTypeKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGenesAnnotationAccIdSpeciesTypeKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .annotation(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesKeywordKeywordSpeciesTypeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.keyword>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.keyword>>[0]>,
) {
  return [
    'genes',
    '/genes/keyword/{keyword}/{speciesTypeKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGenesKeywordKeywordSpeciesTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.keyword>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.keyword>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesKeywordKeywordSpeciesTypeKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .keyword(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.keyword>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.keyword>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesKeywordKeywordSpeciesTypeKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGenesKeywordKeywordSpeciesTypeKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .keyword(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesMapMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.map>[0]>,
) {
  return ['genes', '/genes/map/{mapKey}', toValue(params)] as const
}

export function getGenesMapMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.map>[0]>,
  options?: Parameters<ReturnType<typeof client.genes.map>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesMapMapKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .map(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGenesMapMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.map>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesMapMapKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.map>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGenesMapMapKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .map(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesMappedChrStartStopMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>[0]
  >,
) {
  return [
    'genes',
    '/genes/mapped/{chr}/{start}/{stop}/{mapKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getGenesMappedChrStartStopMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGenesMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .mapped(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesMappedChrStartStopMapKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGenesMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .mapped(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.genes.orthologs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.genes.orthologs.post>[0]
            options?: Parameters<typeof client.genes.orthologs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.orthologs>[0]>,
) {
  return ['genes', '/genes/orthologs/{rgdId}', toValue(params)] as const
}

export function getGenesOrthologsRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.orthologs>[0]>,
  options?: Parameters<ReturnType<typeof client.genes.orthologs>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesOrthologsRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .orthologs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.orthologs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesOrthologsRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGenesOrthologsRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .orthologs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesRegionChrStartStopMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.region>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.region>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes.region>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>[0]
  >,
) {
  return [
    'genes',
    '/genes/region/{chr}/{start}/{stop}/{mapKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getGenesRegionChrStartStopMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.region>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.region>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes.region>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGenesRegionChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .region(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.region>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes.region>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes.region>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesRegionChrStartStopMapKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGenesRegionChrStartStopMapKeyQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .region(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesSpeciesSpeciesTypeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.species>[0]>,
) {
  return ['genes', '/genes/species/{speciesTypeKey}', toValue(params)] as const
}

export function getGenesSpeciesSpeciesTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes.species>[0]>,
  options?: Parameters<ReturnType<typeof client.genes.species>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesSpeciesSpeciesTypeKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genes
        .species(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes.species>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesSpeciesSpeciesTypeKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGenesSpeciesSpeciesTypeKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genes
          .species(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesChrStartStopMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>[0]>,
) {
  return [
    'genes',
    '/genes/{chr}/{start}/{stop}/{mapKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getGenesChrStartStopMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGenesChrStartStopMapKeyQueryKey(params, params2, params3, params4)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .genes(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.genes>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesChrStartStopMapKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGenesChrStartStopMapKeyQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .genes(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesRgdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
) {
  return ['genes', '/genes/{rgdId}', toValue(params)] as const
}

export function getGenesRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
  options?: Parameters<ReturnType<typeof client.genes>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .genes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGenesRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesRgdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGenesRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .genes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenesSymbolSpeciesTypeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes>>[0]>,
) {
  return ['genes', '/genes/{symbol}/{speciesTypeKey}', toValue(params), toValue(params2)] as const
}

export function getGenesSymbolSpeciesTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.genes>>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenesSymbolSpeciesTypeKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .genes(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.genes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genes>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenesSymbolSpeciesTypeKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGenesSymbolSpeciesTypeKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .genes(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLookupGeneTypesQueryKey() {
  return ['lookup', '/lookup/geneTypes'] as const
}

export function getLookupGeneTypesQueryOptions(
  options?: Parameters<typeof client.lookup.geneTypes.get>[0],
) {
  return {
    queryKey: getLookupGeneTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.geneTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLookupGeneTypes<
  TData = Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getLookupGeneTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lookup.geneTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLookupGeneTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.geneTypes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblGene>[0]>,
) {
  return ['lookup', '/lookup/id/map/EnsemblGene/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapEnsemblGeneRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblGene>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapEnsemblGeneRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .EnsemblGene(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblGene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapEnsemblGeneRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapEnsemblGeneRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .EnsemblGene(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblProtein>[0]>,
) {
  return ['lookup', '/lookup/id/map/EnsemblProtein/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapEnsemblProteinRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblProtein>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapEnsemblProteinRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .EnsemblProtein(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblProtein>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapEnsemblProteinRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapEnsemblProteinRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .EnsemblProtein(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0]>,
) {
  return ['lookup', '/lookup/id/map/EnsemblTranscript/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapEnsemblTranscriptRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapEnsemblTranscriptRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .EnsemblTranscript(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapEnsemblTranscriptRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapEnsemblTranscriptRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .EnsemblTranscript(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GTEx>[0]>,
) {
  return ['lookup', '/lookup/id/map/GTEx/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapGTExRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GTEx>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.GTEx>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapGTExRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .GTEx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GTEx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapGTExRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapGTExRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .GTEx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0]>,
) {
  return ['lookup', '/lookup/id/map/GenBankNucleotide/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapGenBankNucleotideRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapGenBankNucleotideRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .GenBankNucleotide(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapGenBankNucleotideRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapGenBankNucleotideRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .GenBankNucleotide(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GenBankProtein>[0]>,
) {
  return ['lookup', '/lookup/id/map/GenBankProtein/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapGenBankProteinRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GenBankProtein>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapGenBankProteinRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .GenBankProtein(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.GenBankProtein>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapGenBankProteinRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapGenBankProteinRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .GenBankProtein(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.HGNC>[0]>,
) {
  return ['lookup', '/lookup/id/map/HGNC/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapHGNCRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.HGNC>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.HGNC>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapHGNCRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .HGNC(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.HGNC>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapHGNCRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapHGNCRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .HGNC(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.lookup.id.map.MGI.post>[0]
            options?: Parameters<typeof client.lookup.id.map.MGI.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.MGI>[0]>,
) {
  return ['lookup', '/lookup/id/map/MGI/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapMGIRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.MGI>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.MGI>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapMGIRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .MGI(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.MGI>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapMGIRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapMGIRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .MGI(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.NCBIGene>[0]>,
) {
  return ['lookup', '/lookup/id/map/NCBIGene/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapNCBIGeneRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.NCBIGene>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapNCBIGeneRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .NCBIGene(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.NCBIGene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapNCBIGeneRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapNCBIGeneRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .NCBIGene(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.UniProt>[0]>,
) {
  return ['lookup', '/lookup/id/map/UniProt/{rgdId}', toValue(params)] as const
}

export function getLookupIdMapUniProtRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.UniProt>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.id.map.UniProt>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupIdMapUniProtRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.id.map
        .UniProt(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.id.map.UniProt>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupIdMapUniProtRgdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupIdMapUniProtRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.id.map
          .UniProt(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLookupMapsSpeciesTypeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.maps>[0]>,
) {
  return ['lookup', '/lookup/maps/{speciesTypeKey}', toValue(params)] as const
}

export function getLookupMapsSpeciesTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.maps>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.maps>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupMapsSpeciesTypeKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup
        .maps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.maps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupMapsSpeciesTypeKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupMapsSpeciesTypeKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup
          .maps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLookupSpeciesTypeKeysQueryKey() {
  return ['lookup', '/lookup/speciesTypeKeys'] as const
}

export function getLookupSpeciesTypeKeysQueryOptions(
  options?: Parameters<typeof client.lookup.speciesTypeKeys.get>[0],
) {
  return {
    queryKey: getLookupSpeciesTypeKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup.speciesTypeKeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupSpeciesTypeKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lookup.speciesTypeKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLookupSpeciesTypeKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup.speciesTypeKeys.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLookupStandardUnitAccIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.standardUnit>[0]>,
) {
  return ['lookup', '/lookup/standardUnit/{accId}', toValue(params)] as const
}

export function getLookupStandardUnitAccIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.standardUnit>[0]>,
  options?: Parameters<ReturnType<typeof client.lookup.standardUnit>['get']>[0],
) {
  return {
    queryKey: computed(() => getLookupStandardUnitAccIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lookup
        .standardUnit(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lookup.standardUnit>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLookupStandardUnitAccIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLookupStandardUnitAccIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lookup
          .standardUnit(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMapsChrChromosomeMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.maps.chr>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.maps.chr>>[0]>,
) {
  return ['maps', '/maps/chr/{chromosome}/{mapKey}', toValue(params), toValue(params2)] as const
}

export function getMapsChrChromosomeMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.maps.chr>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.maps.chr>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.maps.chr>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMapsChrChromosomeMapKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.maps
        .chr(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.maps.chr>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.maps.chr>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMapsChrChromosomeMapKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMapsChrChromosomeMapKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.maps
          .chr(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMapsChrMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.maps.chr>[0]>,
) {
  return ['maps', '/maps/chr/{mapKey}', toValue(params)] as const
}

export function getMapsChrMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.maps.chr>[0]>,
  options?: Parameters<ReturnType<typeof client.maps.chr>['get']>[0],
) {
  return {
    queryKey: computed(() => getMapsChrMapKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.maps
        .chr(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMapsChrMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.maps.chr>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMapsChrMapKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps.chr>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMapsChrMapKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.maps
          .chr(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMapsSpeciesTypeKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.maps>[0]>,
) {
  return ['maps', '/maps/{speciesTypeKey}', toValue(params)] as const
}

export function getMapsSpeciesTypeKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.maps>[0]>,
  options?: Parameters<ReturnType<typeof client.maps>['get']>[0],
) {
  return {
    queryKey: computed(() => getMapsSpeciesTypeKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .maps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMapsSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.maps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMapsSpeciesTypeKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMapsSpeciesTypeKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .maps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntologyOntAccIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.ont>[0]>,
) {
  return ['ontology', '/ontology/ont/{accId}', toValue(params)] as const
}

export function getOntologyOntAccIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.ont>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.ont>['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologyOntAccIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .ont(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.ont>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntologyOntAccIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.ont>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOntologyOntAccIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontology
          .ont(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntologyTermAccId1AccId2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontology.term>>[0]>,
) {
  return [
    'ontology',
    '/ontology/term/{accId1}/{accId2}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOntologyTermAccId1AccId2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontology.term>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ontology.term>>['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologyTermAccId1AccId2QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .term(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontology.term>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntologyTermAccId1AccId2QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOntologyTermAccId1AccId2QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontology
          .term(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntologyTermAccIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
) {
  return ['ontology', '/ontology/term/{accId}', toValue(params)] as const
}

export function getOntologyTermAccIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologyTermAccIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .term(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntologyTermAccIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOntologyTermAccIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontology
          .term(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPathwaysDiagramsSearchSearchStringQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pathways.diagrams.search>[0]>,
) {
  return ['pathways', '/pathways/diagrams/search/{searchString}', toValue(params)] as const
}

export function getPathwaysDiagramsSearchSearchStringQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pathways.diagrams.search>[0]>,
  options?: Parameters<ReturnType<typeof client.pathways.diagrams.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getPathwaysDiagramsSearchSearchStringQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pathways.diagrams
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pathways.diagrams.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPathwaysDiagramsSearchSearchStringQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPathwaysDiagramsSearchSearchStringQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pathways.diagrams
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPathwaysDiagramsForCategoryCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pathways.diagramsForCategory>[0]>,
) {
  return ['pathways', '/pathways/diagramsForCategory/{category}', toValue(params)] as const
}

export function getPathwaysDiagramsForCategoryCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pathways.diagramsForCategory>[0]>,
  options?: Parameters<ReturnType<typeof client.pathways.diagramsForCategory>['get']>[0],
) {
  return {
    queryKey: computed(() => getPathwaysDiagramsForCategoryCategoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pathways
        .diagramsForCategory(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pathways.diagramsForCategory>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPathwaysDiagramsForCategoryCategoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPathwaysDiagramsForCategoryCategoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pathways
          .diagramsForCategory(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phenotype.phenominer.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>[0]
  >,
) {
  return [
    'phenotype',
    '/phenotype/phenominer/chart/{speciesTypeKey}/{refRgdId}/{termString}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phenotype.phenominer.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phenotype.phenominer
        .chart(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.phenotype.phenominer.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phenotype.phenominer
          .chart(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.phenotype.phenominer.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0]>,
) {
  return [
    'phenotype',
    '/phenotype/phenominer/chart/{speciesTypeKey}/{termString}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.phenotype.phenominer.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.phenotype.phenominer
        .chart(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.phenotype.phenominer.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.phenotype.phenominer
          .chart(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQtlsMappedChrStartStopMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.qtls.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.qtls.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.qtls.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>[0]
  >,
) {
  return [
    'qtls',
    '/qtls/mapped/{chr}/{start}/{stop}/{mapKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getQtlsMappedChrStartStopMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.qtls.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.qtls.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.qtls.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getQtlsMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.qtls
        .mapped(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.qtls.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.qtls.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.qtls.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getQtlsMappedChrStartStopMapKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getQtlsMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.qtls
          .mapped(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQtlsChrStartStopMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.qtls>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.qtls>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.qtls>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>[0]>,
) {
  return [
    'qtls',
    '/qtls/{chr}/{start}/{stop}/{mapKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getQtlsChrStartStopMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.qtls>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.qtls>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.qtls>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getQtlsChrStartStopMapKeyQueryKey(params, params2, params3, params4)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .qtls(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.qtls>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.qtls>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.qtls>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getQtlsChrStartStopMapKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getQtlsChrStartStopMapKeyQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .qtls(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQtlsRgdIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.qtls>[0]>) {
  return ['qtls', '/qtls/{rgdId}', toValue(params)] as const
}

export function getQtlsRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.qtls>[0]>,
  options?: Parameters<ReturnType<typeof client.qtls>['get']>[0],
) {
  return {
    queryKey: computed(() => getQtlsRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .qtls(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQtlsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.qtls>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQtlsRgdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.qtls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQtlsRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .qtls(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSslpsMappedChrStartStopMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sslps.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sslps.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.sslps.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>[0]
  >,
) {
  return [
    'sslps',
    '/sslps/mapped/{chr}/{start}/{stop}/{mapKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getSslpsMappedChrStartStopMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sslps.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sslps.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.sslps.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSslpsMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sslps
        .mapped(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sslps.mapped>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sslps.mapped>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.sslps.mapped>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSslpsMappedChrStartStopMapKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSslpsMappedChrStartStopMapKeyQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sslps
          .mapped(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.activeObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.activeObject>>[0]>,
) {
  return [
    'stats',
    '/stats/count/activeObject/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.activeObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.activeObject>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .activeObject(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.activeObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.activeObject>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .activeObject(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.geneType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.geneType>>[0]>,
) {
  return [
    'stats',
    '/stats/count/geneType/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.geneType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.geneType>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .geneType(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.geneType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.geneType>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .geneType(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectStatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectStatus>>[0]>,
) {
  return [
    'stats',
    '/stats/count/objectStatus/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectStatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectStatus>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .objectStatus(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectStatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectStatus>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .objectStatus(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithRefSeq>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectWithRefSeq>>[0]>,
) {
  return [
    'stats',
    '/stats/count/objectWithRefSeq/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithRefSeq>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectWithRefSeq>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .objectWithRefSeq(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithRefSeq>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectWithRefSeq>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .objectWithRefSeq(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithReference>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.objectWithReference>>[0]
  >,
) {
  return [
    'stats',
    '/stats/count/objectWithReference/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithReference>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.objectWithReference>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .objectWithReference(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithReference>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.objectWithReference>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .objectWithReference(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithXdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectWithXdb>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/count/objectWithXdb/{speciesTypeKey}/{objectKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithXdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectWithXdb>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .objectWithXdb(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.objectWithXdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.objectWithXdb>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .objectWithXdb(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.proteinInteraction>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.proteinInteraction>>[0]
  >,
) {
  return [
    'stats',
    '/stats/count/proteinInteraction/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.proteinInteraction>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.proteinInteraction>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .proteinInteraction(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.proteinInteraction>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.proteinInteraction>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .proteinInteraction(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.qtlInheritanceType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.qtlInheritanceType>>[0]
  >,
) {
  return [
    'stats',
    '/stats/count/qtlInheritanceType/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.qtlInheritanceType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.qtlInheritanceType>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .qtlInheritanceType(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.qtlInheritanceType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.count.qtlInheritanceType>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .qtlInheritanceType(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.retiredObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.retiredObject>>[0]>,
) {
  return [
    'stats',
    '/stats/count/retiredObject/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.retiredObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.retiredObject>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .retiredObject(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.retiredObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.retiredObject>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .retiredObject(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.strainType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.strainType>>[0]>,
) {
  return [
    'stats',
    '/stats/count/strainType/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.strainType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.strainType>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .strainType(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.strainType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.strainType>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .strainType(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.withdrawnObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.withdrawnObject>>[0]>,
) {
  return [
    'stats',
    '/stats/count/withdrawnObject/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.withdrawnObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.withdrawnObject>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .withdrawnObject(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.withdrawnObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.withdrawnObject>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .withdrawnObject(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.xdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.xdb>>[0]>,
) {
  return [
    'stats',
    '/stats/count/xdb/{speciesTypeKey}/{dateYYYYMMDD}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.xdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.xdb>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.count
        .xdb(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.count.xdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.count.xdb>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.count
          .xdb(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.activeObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.activeObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/activeObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.activeObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.activeObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .activeObject(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.activeObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.activeObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .activeObject(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.geneType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.geneType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/geneType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.geneType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.geneType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .geneType(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.geneType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.geneType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .geneType(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectStatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectStatus>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/objectStatus/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectStatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectStatus>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .objectStatus(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectStatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectStatus>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .objectStatus(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithRefSeq>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectWithRefSeq>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/objectWithRefSeq/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithRefSeq>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectWithRefSeq>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .objectWithRefSeq(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithRefSeq>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectWithRefSeq>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .objectWithRefSeq(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithReference>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.diff.objectWithReference>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/objectWithReference/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithReference>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.diff.objectWithReference>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .objectWithReference(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithReference>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.stats.diff.objectWithReference>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .objectWithReference(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithXdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectWithXdb>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/objectWithXdb/{speciesTypeKey}/{objectKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithXdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectWithXdb>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .objectWithXdb(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.objectWithXdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.objectWithXdb>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .objectWithXdb(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.proteinInteraction>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.proteinInteraction>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/proteinInteraction/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.proteinInteraction>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.proteinInteraction>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .proteinInteraction(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.proteinInteraction>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.proteinInteraction>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .proteinInteraction(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.qtlInheritanceType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.qtlInheritanceType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/qtlInheritanceType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.qtlInheritanceType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.qtlInheritanceType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .qtlInheritanceType(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.qtlInheritanceType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.qtlInheritanceType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .qtlInheritanceType(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.retiredObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.retiredObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/retiredObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.retiredObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.retiredObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .retiredObject(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.retiredObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.retiredObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .retiredObject(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.strainType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.strainType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/strainType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.strainType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.strainType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .strainType(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.strainType>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.strainType>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .strainType(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.withdrawnObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.withdrawnObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>[0]
  >,
) {
  return [
    'stats',
    '/stats/diff/withdrawnObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.withdrawnObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.withdrawnObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .withdrawnObject(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.withdrawnObject>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.withdrawnObject>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .withdrawnObject(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.xdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.xdb>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>[0]>,
) {
  return [
    'stats',
    '/stats/diff/xdb/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.xdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.xdb>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.diff
        .xdb(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.diff.xdb>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.diff.xdb>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.diff
          .xdb(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsTermAccIdFilterAccIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.term>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.term>>[0]>,
) {
  return ['stats', '/stats/term/{accId}/{filterAccId}', toValue(params), toValue(params2)] as const
}

export function getStatsTermAccIdFilterAccIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats.term>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.term>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stats.term>>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsTermAccIdFilterAccIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats
        .term(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stats.term>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stats.term>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsTermAccIdFilterAccIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStatsTermAccIdFilterAccIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats
          .term(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStrainsAllQueryKey() {
  return ['strains', '/strains/all'] as const
}

export function getStrainsAllQueryOptions(options?: Parameters<typeof client.strains.all.get>[0]) {
  return {
    queryKey: getStrainsAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.strains.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStrainsAll<
  TData = Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strains.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
          ReturnType<typeof getStrainsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.strains.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStrainsAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.strains.all.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStrainsChrStartStopMapKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.strains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.strains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.strains>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>[0]
  >,
) {
  return [
    'strains',
    '/strains/{chr}/{start}/{stop}/{mapKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getStrainsChrStartStopMapKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.strains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.strains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.strains>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStrainsChrStartStopMapKeyQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .strains(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.strains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.strains>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.strains>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStrainsChrStartStopMapKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStrainsChrStartStopMapKeyQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .strains(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStrainsRgdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.strains>[0]>,
) {
  return ['strains', '/strains/{rgdId}', toValue(params)] as const
}

export function getStrainsRgdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.strains>[0]>,
  options?: Parameters<ReturnType<typeof client.strains>['get']>[0],
) {
  return {
    queryKey: computed(() => getStrainsRgdIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .strains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStrainsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.strains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStrainsRgdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.strains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStrainsRgdIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .strains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
