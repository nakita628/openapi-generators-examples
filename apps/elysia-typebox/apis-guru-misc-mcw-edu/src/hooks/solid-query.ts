import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAgrAffectedGenomicModelsTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.agr.affectedGenomicModels>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.affectedGenomicModels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAgrAffectedGenomicModelsTaxonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.affectedGenomicModels>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAgrAffectedGenomicModelsTaxonIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAgrAllelesTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.agr.alleles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.alleles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAgrAllelesTaxonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.alleles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAgrAllelesTaxonIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createAgrExpressionTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.agr.expression>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.expression>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAgrExpressionTaxonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.expression>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAgrExpressionTaxonIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAgrPhenotypesTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.agr.phenotypes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.phenotypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAgrPhenotypesTaxonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.phenotypes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAgrPhenotypesTaxonIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAgrVariantsTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.agr.variants>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr.variants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAgrVariantsTaxonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr.variants>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAgrVariantsTaxonIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAgrTaxonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.agr>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAgrTaxonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agr>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAgrTaxonIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostAnnotationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.annotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.annotations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.annotations.post>[0]
            options?: Parameters<typeof client.annotations.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnnotationsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAnnotationsAccIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.annotations.accId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.accId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.accId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsAccIdRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAnnotationsCountAccIdIncludeChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.annotations.count>[0],
  params2: () => Parameters<ReturnType<typeof client.annotations.count>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnnotationsCountAccIdIncludeChildrenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.count>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsCountAccIdIncludeChildrenQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren<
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
  params: () => Parameters<typeof client.annotations.count>[0],
  params2: () => Parameters<ReturnType<typeof client.annotations.count>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType<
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
  params: () => Parameters<typeof client.annotations.count>[0],
  params2: () => Parameters<ReturnType<typeof client.annotations.count>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.annotations.count>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations.count>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAnnotationsReferenceRefRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.annotations.reference>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.reference>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnnotationsReferenceRefRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.reference>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsReferenceRefRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAnnotationsRgdIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.annotations.rgdId>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotations.rgdId>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnnotationsRgdIdRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotations.rgdId>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsRgdIdRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAnnotationsRgdIdRgdIdOntologyPrefix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.annotations.rgdId>[0],
  params2: () => Parameters<ReturnType<typeof client.annotations.rgdId>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnnotationsRgdIdRgdIdOntologyPrefixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations.rgdId>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsRgdIdRgdIdOntologyPrefixQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAnnotationsAccIdRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.annotations>[0],
  params2: () => Parameters<ReturnType<typeof client.annotations>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.annotations>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnnotationsAccIdRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.annotations>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsAccIdRgdIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAnnotationsAccIdSpeciesTypeKeyIncludeChildren<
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
  params: () => Parameters<typeof client.annotations>[0],
  params2: () => Parameters<ReturnType<typeof client.annotations>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.annotations>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.annotations>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostEnrichmentAnnotatedGenes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.enrichment.annotatedGenes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnrichmentAnnotatedGenesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostEnrichmentData<
  TError = Exclude<Awaited<ReturnType<typeof client.enrichment.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.enrichment.data.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.enrichment.data.post>[0]
            options?: Parameters<typeof client.enrichment.data.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnrichmentDataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGenesAffyIdAffyIdSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes.affyId>[0],
  params2: () => Parameters<ReturnType<typeof client.genes.affyId>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesAffyIdAffyIdSpeciesTypeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.affyId>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesAffyIdAffyIdSpeciesTypeKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGenesAliasAliasSymbolSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes.alias>[0],
  params2: () => Parameters<ReturnType<typeof client.genes.alias>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.alias>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesAliasAliasSymbolSpeciesTypeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.alias>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesAliasAliasSymbolSpeciesTypeKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGenesAlleleRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes.allele>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.allele>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesAlleleRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.allele>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenesAlleleRgdIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostGenesAnnotation<
  TError = Exclude<Awaited<ReturnType<typeof client.genes.annotation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGenesAnnotationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGenesAnnotationAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes.annotation>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.annotation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesAnnotationAccIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.annotation>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesAnnotationAccIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGenesAnnotationAccIdSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes.annotation>[0],
  params2: () => Parameters<ReturnType<typeof client.genes.annotation>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesAnnotationAccIdSpeciesTypeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.annotation>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesAnnotationAccIdSpeciesTypeKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGenesKeywordKeywordSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes.keyword>[0],
  params2: () => Parameters<ReturnType<typeof client.genes.keyword>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesKeywordKeywordSpeciesTypeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes.keyword>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesKeywordKeywordSpeciesTypeKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGenesMapMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.genes.map>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.map>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesMapMapKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.map>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenesMapMapKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGenesMappedChrStartStopMapKey<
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
  params: () => Parameters<typeof client.genes.mapped>[0],
  params2: () => Parameters<ReturnType<typeof client.genes.mapped>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.genes.mapped>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.mapped>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostGenesOrthologs<
  TError = Exclude<Awaited<ReturnType<typeof client.genes.orthologs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.genes.orthologs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.genes.orthologs.post>[0]
            options?: Parameters<typeof client.genes.orthologs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGenesOrthologsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGenesOrthologsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes.orthologs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.orthologs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesOrthologsRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.orthologs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesOrthologsRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGenesRegionChrStartStopMapKey<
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
  params: () => Parameters<typeof client.genes.region>[0],
  params2: () => Parameters<ReturnType<typeof client.genes.region>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.genes.region>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes.region>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesRegionChrStartStopMapKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGenesSpeciesSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes.species>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes.species>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesSpeciesSpeciesTypeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes.species>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesSpeciesSpeciesTypeKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createGenesChrStartStopMapKey<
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
  params: () => Parameters<typeof client.genes>[0],
  params2: () => Parameters<ReturnType<typeof client.genes>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.genes>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesChrStartStopMapKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genes>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesChrStartStopMapKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createGenesRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.genes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenesRgdIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGenesSymbolSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genes>[0],
  params2: () => Parameters<ReturnType<typeof client.genes>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.genes>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenesSymbolSpeciesTypeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.genes>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenesSymbolSpeciesTypeKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createLookupGeneTypes<
  TData = Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lookup.geneTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLookupGeneTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lookup.geneTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLookupGeneTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostLookupIdMapEnsemblGene<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblGene.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapEnsemblGeneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapEnsemblGeneRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.EnsemblGene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapEnsemblGeneRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblGene>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapEnsemblGeneRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapEnsemblProtein<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblProtein.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapEnsemblProteinMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapEnsemblProteinRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.EnsemblProtein>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapEnsemblProteinRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblProtein>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapEnsemblProteinRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapEnsemblTranscript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.EnsemblTranscript.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapEnsemblTranscriptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapEnsemblTranscriptRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.EnsemblTranscript>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapEnsemblTranscriptRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.EnsemblTranscript>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapEnsemblTranscriptRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapGTEx<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.GTEx.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapGTExMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapGTExRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.GTEx>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GTEx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapGTExRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GTEx>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapGTExRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapGenBankNucleotide<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.GenBankNucleotide.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapGenBankNucleotideMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapGenBankNucleotideRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.GenBankNucleotide>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapGenBankNucleotideRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankNucleotide>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapGenBankNucleotideRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapGenBankProtein<
  TError = Exclude<
    Awaited<ReturnType<typeof client.lookup.id.map.GenBankProtein.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapGenBankProteinMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapGenBankProteinRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.GenBankProtein>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapGenBankProteinRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.GenBankProtein>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapGenBankProteinRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapHGNC<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.HGNC.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapHGNCMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapHGNCRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.HGNC>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.HGNC>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapHGNCRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.HGNC>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapHGNCRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapMGI<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.MGI.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapMGIMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapMGIRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.MGI>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.MGI>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapMGIRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.MGI>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapMGIRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapNCBIGene<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.NCBIGene.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapNCBIGeneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapNCBIGeneRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.NCBIGene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapNCBIGeneRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.NCBIGene>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapNCBIGeneRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostLookupIdMapUniProt<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.id.map.UniProt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLookupIdMapUniProtMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLookupIdMapUniProtRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.id.map.UniProt>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.id.map.UniProt>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupIdMapUniProtRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.id.map.UniProt>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupIdMapUniProtRgdIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLookupMapsSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.maps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.maps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupMapsSpeciesTypeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.maps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupMapsSpeciesTypeKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createLookupSpeciesTypeKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.lookup.speciesTypeKeys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupSpeciesTypeKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lookup.speciesTypeKeys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLookupSpeciesTypeKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLookupStandardUnitAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lookup.standardUnit>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lookup.standardUnit>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLookupStandardUnitAccIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lookup.standardUnit>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLookupStandardUnitAccIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMapsChrChromosomeMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.maps.chr>[0],
  params2: () => Parameters<ReturnType<typeof client.maps.chr>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.chr>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMapsChrChromosomeMapKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.chr>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMapsChrChromosomeMapKeyQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMapsChrMapKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.maps.chr>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maps.chr>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMapsChrMapKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps.chr>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMapsChrMapKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMapsSpeciesTypeKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.maps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.maps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMapsSpeciesTypeKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMapsSpeciesTypeKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOntologyOntAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontology.ont>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.ont>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntologyOntAccIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.ont>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOntologyOntAccIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createOntologyTermAccId1AccId2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontology.term>[0],
  params2: () => Parameters<ReturnType<typeof client.ontology.term>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.term>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntologyTermAccId1AccId2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.term>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOntologyTermAccId1AccId2QueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOntologyTermAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontology.term>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntologyTermAccIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOntologyTermAccIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPathwaysDiagramsSearchSearchString<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pathways.diagrams.search>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pathways.diagrams.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPathwaysDiagramsSearchSearchStringQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pathways.diagrams.search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPathwaysDiagramsSearchSearchStringQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPathwaysDiagramsForCategoryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pathways.diagramsForCategory>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pathways.diagramsForCategory>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPathwaysDiagramsForCategoryCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pathways.diagramsForCategory>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPathwaysDiagramsForCategoryCategoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString<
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
  params: () => Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: () => Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPhenotypePhenominerChartSpeciesTypeKeyTermString<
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
  params: () => Parameters<typeof client.phenotype.phenominer.chart>[0],
  params2: () => Parameters<ReturnType<typeof client.phenotype.phenominer.chart>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.phenotype.phenominer.chart>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPhenotypePhenominerChartSpeciesTypeKeyTermStringQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createQtlsMappedChrStartStopMapKey<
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
  params: () => Parameters<typeof client.qtls.mapped>[0],
  params2: () => Parameters<ReturnType<typeof client.qtls.mapped>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.qtls.mapped>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls.mapped>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQtlsMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createQtlsChrStartStopMapKey<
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
  params: () => Parameters<typeof client.qtls>[0],
  params2: () => Parameters<ReturnType<typeof client.qtls>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.qtls>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQtlsChrStartStopMapKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.qtls>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQtlsChrStartStopMapKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createQtlsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.qtls>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.qtls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQtlsRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.qtls>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQtlsRgdIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSslpsMappedChrStartStopMapKey<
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
  params: () => Parameters<typeof client.sslps.mapped>[0],
  params2: () => Parameters<ReturnType<typeof client.sslps.mapped>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.sslps.mapped>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.sslps.mapped>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSslpsMappedChrStartStopMapKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.activeObject>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.activeObject>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.activeObject>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stats.count.geneType>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.geneType>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.geneType>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.objectStatus>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.objectStatus>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.objectStatus>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.objectWithRefSeq>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.objectWithRefSeq>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithRefSeq>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.objectWithReference>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.objectWithReference>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.objectWithReference>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.objectWithXdb>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.objectWithXdb>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.count.objectWithXdb>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.proteinInteraction>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.proteinInteraction>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.proteinInteraction>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.qtlInheritanceType>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.qtlInheritanceType>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.qtlInheritanceType>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.retiredObject>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.retiredObject>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.retiredObject>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.strainType>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.strainType>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.strainType>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.count.withdrawnObject>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.withdrawnObject>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.stats.count.withdrawnObject>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsCountXdbSpeciesTypeKeyDateYYYYMMDD<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stats.count.xdb>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.count.xdb>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.count.xdb>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsCountXdbSpeciesTypeKeyDateYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.activeObject>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.activeObject>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.activeObject>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.geneType>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.geneType>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.geneType>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.objectStatus>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.objectStatus>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectStatus>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.objectWithRefSeq>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.objectWithRefSeq>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithRefSeq>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.objectWithReference>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.objectWithReference>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithReference>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.objectWithXdb>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.objectWithXdb>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.objectWithXdb>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.proteinInteraction>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.proteinInteraction>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.proteinInteraction>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.qtlInheritanceType>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.qtlInheritanceType>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.qtlInheritanceType>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.retiredObject>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.retiredObject>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.retiredObject>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.strainType>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.strainType>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.strainType>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.withdrawnObject>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.withdrawnObject>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stats.diff.withdrawnObject>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD<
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
  params: () => Parameters<typeof client.stats.diff.xdb>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.diff.xdb>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.stats.diff.xdb>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDDQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStatsTermAccIdFilterAccId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stats.term>[0],
  params2: () => Parameters<ReturnType<typeof client.stats.term>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.stats.term>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatsTermAccIdFilterAccIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stats.term>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStatsTermAccIdFilterAccIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStrainsAll<
  TData = Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strains.all.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.strains.all.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStrainsAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.strains.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStrainsAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createStrainsChrStartStopMapKey<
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
  params: () => Parameters<typeof client.strains>[0],
  params2: () => Parameters<ReturnType<typeof client.strains>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.strains>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getStrainsChrStartStopMapKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.strains>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStrainsChrStartStopMapKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createStrainsRgdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.strains>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.strains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStrainsRgdIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.strains>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStrainsRgdIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
