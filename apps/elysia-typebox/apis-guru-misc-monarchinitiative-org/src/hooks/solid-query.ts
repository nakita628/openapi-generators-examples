import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAssociationKey() {
  return ['association'] as const
}

export function getBioentityKey() {
  return ['bioentity'] as const
}

export function getBioentitysetKey() {
  return ['bioentityset'] as const
}

export function getCamKey() {
  return ['cam'] as const
}

export function getEvidenceKey() {
  return ['evidence'] as const
}

export function getGenomeKey() {
  return ['genome'] as const
}

export function getGraphKey() {
  return ['graph'] as const
}

export function getIdentifierKey() {
  return ['identifier'] as const
}

export function getIndividualKey() {
  return ['individual'] as const
}

export function getMartKey() {
  return ['mart'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getMmeKey() {
  return ['mme'] as const
}

export function getNlpKey() {
  return ['nlp'] as const
}

export function getOntolKey() {
  return ['ontol'] as const
}

export function getOntologyKey() {
  return ['ontology'] as const
}

export function getOwlKey() {
  return ['owl'] as const
}

export function getPairKey() {
  return ['pair'] as const
}

export function getRelationKey() {
  return ['relation'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSimKey() {
  return ['sim'] as const
}

export function getVariationKey() {
  return ['variation'] as const
}

export function getAssociationBetweenSubjectObjectQueryKey(
  params: Parameters<typeof client.association.between>[0],
  params2: Parameters<ReturnType<typeof client.association.between>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'association',
    '/association/between/{subject}/{object}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAssociationBetweenSubjectObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.between>[0],
  params2: Parameters<ReturnType<typeof client.association.between>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationBetweenSubjectObjectQueryKey>
  >({
    queryKey: getAssociationBetweenSubjectObjectQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.association
        .between(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssociationBetweenSubjectObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.association.between>[0],
  params2: () => Parameters<ReturnType<typeof client.association.between>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationBetweenSubjectObjectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssociationBetweenSubjectObjectQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAssociationFindSubjectCategoryQueryKey(
  params: Parameters<typeof client.association.find>[0],
  options?: Parameters<ReturnType<typeof client.association.find>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/find/{subject_category}', params, keyArgs] as const
}

export function getAssociationFindSubjectCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.find>[0],
  options?: Parameters<ReturnType<typeof client.association.find>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationFindSubjectCategoryQueryKey>
  >({
    queryKey: getAssociationFindSubjectCategoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.association
        .find(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssociationFindSubjectCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.association.find>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationFindSubjectCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association.find>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssociationFindSubjectCategoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssociationFindSubjectCategoryObjectCategoryQueryKey(
  params: Parameters<typeof client.association.find>[0],
  params2: Parameters<ReturnType<typeof client.association.find>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'association',
    '/association/find/{subject_category}/{object_category}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAssociationFindSubjectCategoryObjectCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.find>[0],
  params2: Parameters<ReturnType<typeof client.association.find>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationFindSubjectCategoryObjectCategoryQueryKey>
  >({
    queryKey: getAssociationFindSubjectCategoryObjectCategoryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.association
        .find(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssociationFindSubjectCategoryObjectCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.association.find>[0],
  params2: () => Parameters<ReturnType<typeof client.association.find>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationFindSubjectCategoryObjectCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssociationFindSubjectCategoryObjectCategoryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAssociationFromSubjectQueryKey(
  params: Parameters<typeof client.association.from>[0],
  options?: Parameters<ReturnType<typeof client.association.from>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/from/{subject}', params, keyArgs] as const
}

export function getAssociationFromSubjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.from>[0],
  options?: Parameters<ReturnType<typeof client.association.from>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationFromSubjectQueryKey>
  >({
    queryKey: getAssociationFromSubjectQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.association
        .from(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssociationFromSubject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.association.from>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationFromSubjectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association.from>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssociationFromSubjectQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssociationToObjectQueryKey(
  params: Parameters<typeof client.association.to>[0],
  options?: Parameters<ReturnType<typeof client.association.to>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/to/{object}', params, keyArgs] as const
}

export function getAssociationToObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.to>[0],
  options?: Parameters<ReturnType<typeof client.association.to>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationToObjectQueryKey>
  >({
    queryKey: getAssociationToObjectQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.association
        .to(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssociationToObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.association.to>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationToObjectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association.to>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssociationToObjectQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssociationTypeAssociationTypeQueryKey(
  params: Parameters<typeof client.association.type>[0],
  options?: Parameters<ReturnType<typeof client.association.type>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/type/{association_type}', params, keyArgs] as const
}

export function getAssociationTypeAssociationTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.type>[0],
  options?: Parameters<ReturnType<typeof client.association.type>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationTypeAssociationTypeQueryKey>
  >({
    queryKey: getAssociationTypeAssociationTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.association
        .type(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssociationTypeAssociationType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.association.type>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationTypeAssociationTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association.type>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssociationTypeAssociationTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAssociationIdQueryKey(params: Parameters<typeof client.association>[0]) {
  return ['association', '/association/{id}', params] as const
}

export function getAssociationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association>[0],
  options?: Parameters<ReturnType<typeof client.association>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationIdQueryKey>
  >({
    queryKey: getAssociationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .association(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssociationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.association>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssociationIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getBioentityAnatomyIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/anatomy/{id}/genes', params, keyArgs] as const
}

export function getBioentityAnatomyIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityAnatomyIdGenesQueryKey>
  >({
    queryKey: getBioentityAnatomyIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .anatomy(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityAnatomyIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.anatomy>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityAnatomyIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityAnatomyIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityAnatomyIdGenesTaxidQueryKey(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/anatomy/{id}/genes/{taxid}', params, params2, keyArgs] as const
}

export function getBioentityAnatomyIdGenesTaxidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityAnatomyIdGenesTaxidQueryKey>
  >({
    queryKey: getBioentityAnatomyIdGenesTaxidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .anatomy(params)
        .genes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityAnatomyIdGenesTaxid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.anatomy>[0],
  params2: () => Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityAnatomyIdGenesTaxidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityAnatomyIdGenesTaxidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBioentityCaseIdDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/diseases', params, keyArgs] as const
}

export function getBioentityCaseIdDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityCaseIdDiseasesQueryKey>
  >({
    queryKey: getBioentityCaseIdDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .case(params)
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityCaseIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityCaseIdDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityCaseIdDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityCaseIdGenotypesQueryKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/genotypes', params, keyArgs] as const
}

export function getBioentityCaseIdGenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityCaseIdGenotypesQueryKey>
  >({
    queryKey: getBioentityCaseIdGenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .case(params)
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityCaseIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityCaseIdGenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityCaseIdGenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityCaseIdModelsQueryKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/models', params, keyArgs] as const
}

export function getBioentityCaseIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityCaseIdModelsQueryKey>
  >({
    queryKey: getBioentityCaseIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .case(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityCaseIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityCaseIdModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityCaseIdModelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityCaseIdPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/phenotypes', params, keyArgs] as const
}

export function getBioentityCaseIdPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityCaseIdPhenotypesQueryKey>
  >({
    queryKey: getBioentityCaseIdPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .case(params)
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityCaseIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityCaseIdPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityCaseIdPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityCaseIdVariantsQueryKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/variants', params, keyArgs] as const
}

export function getBioentityCaseIdVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityCaseIdVariantsQueryKey>
  >({
    queryKey: getBioentityCaseIdVariantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .case(params)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityCaseIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityCaseIdVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityCaseIdVariantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdCasesQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/cases', params, keyArgs] as const
}

export function getBioentityDiseaseIdCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdCasesQueryKey>
  >({
    queryKey: getBioentityDiseaseIdCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdCasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/genes', params, keyArgs] as const
}

export function getBioentityDiseaseIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdGenesQueryKey>
  >({
    queryKey: getBioentityDiseaseIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdGenotypesQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/genotypes', params, keyArgs] as const
}

export function getBioentityDiseaseIdGenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdGenotypesQueryKey>
  >({
    queryKey: getBioentityDiseaseIdGenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdGenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdGenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdModelsQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/models', params, keyArgs] as const
}

export function getBioentityDiseaseIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdModelsQueryKey>
  >({
    queryKey: getBioentityDiseaseIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdModelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdModelsTaxonQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/models/{taxon}', params, params2, keyArgs] as const
}

export function getBioentityDiseaseIdModelsTaxonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdModelsTaxonQueryKey>
  >({
    queryKey: getBioentityDiseaseIdModelsTaxonQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .models(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdModelsTaxon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  params2: () => Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdModelsTaxonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdModelsTaxonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdPathwaysQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/pathways', params, keyArgs] as const
}

export function getBioentityDiseaseIdPathwaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdPathwaysQueryKey>
  >({
    queryKey: getBioentityDiseaseIdPathwaysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .pathways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdPathways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdPathwaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdPathwaysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/phenotypes', params, keyArgs] as const
}

export function getBioentityDiseaseIdPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdPhenotypesQueryKey>
  >({
    queryKey: getBioentityDiseaseIdPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdPublicationsQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/publications', params, keyArgs] as const
}

export function getBioentityDiseaseIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdPublicationsQueryKey>
  >({
    queryKey: getBioentityDiseaseIdPublicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdPublicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdPublicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdTreatmentQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/treatment', params, keyArgs] as const
}

export function getBioentityDiseaseIdTreatmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdTreatmentQueryKey>
  >({
    queryKey: getBioentityDiseaseIdTreatmentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .treatment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdTreatment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdTreatmentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdTreatmentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityDiseaseIdVariantsQueryKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/variants', params, keyArgs] as const
}

export function getBioentityDiseaseIdVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityDiseaseIdVariantsQueryKey>
  >({
    queryKey: getBioentityDiseaseIdVariantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .disease(params)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityDiseaseIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.disease>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityDiseaseIdVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityDiseaseIdVariantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityFunctionIdQueryKey(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}', params, keyArgs] as const
}

export function getBioentityFunctionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityFunctionIdQueryKey>
  >({
    queryKey: getBioentityFunctionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .function(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityFunctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.function>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityFunctionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityFunctionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityFunctionIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/genes', params, keyArgs] as const
}

export function getBioentityFunctionIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityFunctionIdGenesQueryKey>
  >({
    queryKey: getBioentityFunctionIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .function(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityFunctionIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.function>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityFunctionIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityFunctionIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityFunctionIdPublicationsQueryKey(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/publications', params, keyArgs] as const
}

export function getBioentityFunctionIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityFunctionIdPublicationsQueryKey>
  >({
    queryKey: getBioentityFunctionIdPublicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .function(params)
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityFunctionIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.function>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityFunctionIdPublicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityFunctionIdPublicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityFunctionIdTaxonsQueryKey(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/taxons', params, keyArgs] as const
}

export function getBioentityFunctionIdTaxonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityFunctionIdTaxonsQueryKey>
  >({
    queryKey: getBioentityFunctionIdTaxonsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .function(params)
        .taxons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityFunctionIdTaxons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.function>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityFunctionIdTaxonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityFunctionIdTaxonsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdAnatomyQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/anatomy', params, keyArgs] as const
}

export function getBioentityGeneIdAnatomyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdAnatomyQueryKey>
  >({
    queryKey: getBioentityGeneIdAnatomyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .anatomy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdAnatomy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdAnatomyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdAnatomyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdCasesQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/cases', params, keyArgs] as const
}

export function getBioentityGeneIdCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdCasesQueryKey>
  >({
    queryKey: getBioentityGeneIdCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdCasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/diseases', params, keyArgs] as const
}

export function getBioentityGeneIdDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdDiseasesQueryKey>
  >({
    queryKey: getBioentityGeneIdDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdExpressionAnatomyQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/expression/anatomy', params, keyArgs] as const
}

export function getBioentityGeneIdExpressionAnatomyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdExpressionAnatomyQueryKey>
  >({
    queryKey: getBioentityGeneIdExpressionAnatomyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .expression.anatomy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdExpressionAnatomy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdExpressionAnatomyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdExpressionAnatomyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdFunctionQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/function', params, keyArgs] as const
}

export function getBioentityGeneIdFunctionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdFunctionQueryKey>
  >({
    queryKey: getBioentityGeneIdFunctionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .function.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdFunction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdFunctionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdFunctionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdGenotypesQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/genotypes', params, keyArgs] as const
}

export function getBioentityGeneIdGenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdGenotypesQueryKey>
  >({
    queryKey: getBioentityGeneIdGenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdGenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdGenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdHomologsQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/homologs', params, keyArgs] as const
}

export function getBioentityGeneIdHomologsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdHomologsQueryKey>
  >({
    queryKey: getBioentityGeneIdHomologsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .homologs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdHomologs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdHomologsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdHomologsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdInteractionsQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/interactions', params, keyArgs] as const
}

export function getBioentityGeneIdInteractionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdInteractionsQueryKey>
  >({
    queryKey: getBioentityGeneIdInteractionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .interactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdInteractions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdInteractionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdInteractionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdModelsQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/models', params, keyArgs] as const
}

export function getBioentityGeneIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdModelsQueryKey>
  >({
    queryKey: getBioentityGeneIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdModelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdOrthologDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/ortholog/diseases', params, keyArgs] as const
}

export function getBioentityGeneIdOrthologDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdOrthologDiseasesQueryKey>
  >({
    queryKey: getBioentityGeneIdOrthologDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .ortholog.diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdOrthologDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdOrthologDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdOrthologDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdOrthologPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<
    ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/ortholog/phenotypes', params, keyArgs] as const
}

export function getBioentityGeneIdOrthologPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<
    ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdOrthologPhenotypesQueryKey>
  >({
    queryKey: getBioentityGeneIdOrthologPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .ortholog.phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdOrthologPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdOrthologPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdOrthologPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdPathwaysQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/pathways', params, keyArgs] as const
}

export function getBioentityGeneIdPathwaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdPathwaysQueryKey>
  >({
    queryKey: getBioentityGeneIdPathwaysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .pathways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdPathways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdPathwaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdPathwaysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/phenotypes', params, keyArgs] as const
}

export function getBioentityGeneIdPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdPhenotypesQueryKey>
  >({
    queryKey: getBioentityGeneIdPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdPublicationsQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/publications', params, keyArgs] as const
}

export function getBioentityGeneIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdPublicationsQueryKey>
  >({
    queryKey: getBioentityGeneIdPublicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdPublicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdPublicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGeneIdVariantsQueryKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/variants', params, keyArgs] as const
}

export function getBioentityGeneIdVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGeneIdVariantsQueryKey>
  >({
    queryKey: getBioentityGeneIdVariantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .gene(params)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGeneIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.gene>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGeneIdVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGeneIdVariantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGenotypeIdCasesQueryKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/cases', params, keyArgs] as const
}

export function getBioentityGenotypeIdCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGenotypeIdCasesQueryKey>
  >({
    queryKey: getBioentityGenotypeIdCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .genotype(params)
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGenotypeIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.genotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGenotypeIdCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGenotypeIdCasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGenotypeIdDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/diseases', params, keyArgs] as const
}

export function getBioentityGenotypeIdDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGenotypeIdDiseasesQueryKey>
  >({
    queryKey: getBioentityGenotypeIdDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .genotype(params)
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGenotypeIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.genotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGenotypeIdDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGenotypeIdDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGenotypeIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/genes', params, keyArgs] as const
}

export function getBioentityGenotypeIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGenotypeIdGenesQueryKey>
  >({
    queryKey: getBioentityGenotypeIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .genotype(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGenotypeIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.genotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGenotypeIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGenotypeIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGenotypeIdGenotypesQueryKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/genotypes', params, keyArgs] as const
}

export function getBioentityGenotypeIdGenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGenotypeIdGenotypesQueryKey>
  >({
    queryKey: getBioentityGenotypeIdGenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .genotype(params)
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGenotypeIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.genotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGenotypeIdGenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGenotypeIdGenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGenotypeIdModelsQueryKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/models', params, keyArgs] as const
}

export function getBioentityGenotypeIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGenotypeIdModelsQueryKey>
  >({
    queryKey: getBioentityGenotypeIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .genotype(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGenotypeIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.genotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGenotypeIdModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGenotypeIdModelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGenotypeIdPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/phenotypes', params, keyArgs] as const
}

export function getBioentityGenotypeIdPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGenotypeIdPhenotypesQueryKey>
  >({
    queryKey: getBioentityGenotypeIdPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .genotype(params)
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGenotypeIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.genotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGenotypeIdPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGenotypeIdPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGenotypeIdPublicationsQueryKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/publications', params, keyArgs] as const
}

export function getBioentityGenotypeIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGenotypeIdPublicationsQueryKey>
  >({
    queryKey: getBioentityGenotypeIdPublicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .genotype(params)
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGenotypeIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.genotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGenotypeIdPublicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGenotypeIdPublicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGenotypeIdVariantsQueryKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/variants', params, keyArgs] as const
}

export function getBioentityGenotypeIdVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGenotypeIdVariantsQueryKey>
  >({
    queryKey: getBioentityGenotypeIdVariantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .genotype(params)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGenotypeIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.genotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGenotypeIdVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGenotypeIdVariantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityGotermIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.goterm>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/goterm/{id}/genes', params, keyArgs] as const
}

export function getBioentityGotermIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.goterm>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityGotermIdGenesQueryKey>
  >({
    queryKey: getBioentityGotermIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .goterm(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityGotermIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.goterm>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityGotermIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityGotermIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityModelIdCasesQueryKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/cases', params, keyArgs] as const
}

export function getBioentityModelIdCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityModelIdCasesQueryKey>
  >({
    queryKey: getBioentityModelIdCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .model(params)
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityModelIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityModelIdCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityModelIdCasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityModelIdDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/diseases', params, keyArgs] as const
}

export function getBioentityModelIdDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityModelIdDiseasesQueryKey>
  >({
    queryKey: getBioentityModelIdDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .model(params)
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityModelIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityModelIdDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityModelIdDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityModelIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/genes', params, keyArgs] as const
}

export function getBioentityModelIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityModelIdGenesQueryKey>
  >({
    queryKey: getBioentityModelIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .model(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityModelIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityModelIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityModelIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityModelIdGenotypesQueryKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/genotypes', params, keyArgs] as const
}

export function getBioentityModelIdGenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityModelIdGenotypesQueryKey>
  >({
    queryKey: getBioentityModelIdGenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .model(params)
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityModelIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityModelIdGenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityModelIdGenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityModelIdPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/phenotypes', params, keyArgs] as const
}

export function getBioentityModelIdPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityModelIdPhenotypesQueryKey>
  >({
    queryKey: getBioentityModelIdPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .model(params)
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityModelIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityModelIdPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityModelIdPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityModelIdPublicationsQueryKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/publications', params, keyArgs] as const
}

export function getBioentityModelIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityModelIdPublicationsQueryKey>
  >({
    queryKey: getBioentityModelIdPublicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .model(params)
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityModelIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityModelIdPublicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityModelIdPublicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityModelIdVariantsQueryKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/variants', params, keyArgs] as const
}

export function getBioentityModelIdVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityModelIdVariantsQueryKey>
  >({
    queryKey: getBioentityModelIdVariantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .model(params)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityModelIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityModelIdVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityModelIdVariantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPathwayIdDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/diseases', params, keyArgs] as const
}

export function getBioentityPathwayIdDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPathwayIdDiseasesQueryKey>
  >({
    queryKey: getBioentityPathwayIdDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .pathway(params)
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPathwayIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.pathway>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPathwayIdDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPathwayIdDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPathwayIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/genes', params, keyArgs] as const
}

export function getBioentityPathwayIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPathwayIdGenesQueryKey>
  >({
    queryKey: getBioentityPathwayIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .pathway(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPathwayIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.pathway>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPathwayIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPathwayIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPathwayIdPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/phenotypes', params, keyArgs] as const
}

export function getBioentityPathwayIdPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPathwayIdPhenotypesQueryKey>
  >({
    queryKey: getBioentityPathwayIdPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .pathway(params)
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPathwayIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.pathway>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPathwayIdPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPathwayIdPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdAnatomyQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/anatomy', params, keyArgs] as const
}

export function getBioentityPhenotypeIdAnatomyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdAnatomyQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdAnatomyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .anatomy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdAnatomy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdAnatomyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdAnatomyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdCasesQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/cases', params, keyArgs] as const
}

export function getBioentityPhenotypeIdCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdCasesQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdCasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/diseases', params, keyArgs] as const
}

export function getBioentityPhenotypeIdDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdDiseasesQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdGeneTaxidIdsQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bioentity',
    '/bioentity/phenotype/{id}/gene/{taxid}/ids',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBioentityPhenotypeIdGeneTaxidIdsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdGeneTaxidIdsQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdGeneTaxidIdsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .gene(params2)
        .ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdGeneTaxidIds<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  params2: () => Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdGeneTaxidIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdGeneTaxidIdsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/genes', params, keyArgs] as const
}

export function getBioentityPhenotypeIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdGenesQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdGenotypesQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/genotypes', params, keyArgs] as const
}

export function getBioentityPhenotypeIdGenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdGenotypesQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdGenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdGenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdGenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdPathwaysQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/pathways', params, keyArgs] as const
}

export function getBioentityPhenotypeIdPathwaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdPathwaysQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdPathwaysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .pathways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdPathways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdPathwaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdPathwaysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdPublicationsQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/publications', params, keyArgs] as const
}

export function getBioentityPhenotypeIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdPublicationsQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdPublicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdPublicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdPublicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPhenotypeIdVariantsQueryKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/variants', params, keyArgs] as const
}

export function getBioentityPhenotypeIdVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPhenotypeIdVariantsQueryKey>
  >({
    queryKey: getBioentityPhenotypeIdVariantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .phenotype(params)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPhenotypeIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.phenotype>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPhenotypeIdVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPhenotypeIdVariantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPublicationIdDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/diseases', params, keyArgs] as const
}

export function getBioentityPublicationIdDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPublicationIdDiseasesQueryKey>
  >({
    queryKey: getBioentityPublicationIdDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .publication(params)
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPublicationIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPublicationIdDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPublicationIdDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPublicationIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/genes', params, keyArgs] as const
}

export function getBioentityPublicationIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPublicationIdGenesQueryKey>
  >({
    queryKey: getBioentityPublicationIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .publication(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPublicationIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPublicationIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPublicationIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPublicationIdGenotypesQueryKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/genotypes', params, keyArgs] as const
}

export function getBioentityPublicationIdGenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPublicationIdGenotypesQueryKey>
  >({
    queryKey: getBioentityPublicationIdGenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .publication(params)
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPublicationIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPublicationIdGenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPublicationIdGenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPublicationIdModelsQueryKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/models', params, keyArgs] as const
}

export function getBioentityPublicationIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPublicationIdModelsQueryKey>
  >({
    queryKey: getBioentityPublicationIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .publication(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPublicationIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPublicationIdModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPublicationIdModelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPublicationIdPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/phenotypes', params, keyArgs] as const
}

export function getBioentityPublicationIdPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPublicationIdPhenotypesQueryKey>
  >({
    queryKey: getBioentityPublicationIdPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .publication(params)
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPublicationIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPublicationIdPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPublicationIdPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityPublicationIdVariantsQueryKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/variants', params, keyArgs] as const
}

export function getBioentityPublicationIdVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityPublicationIdVariantsQueryKey>
  >({
    queryKey: getBioentityPublicationIdVariantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .publication(params)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityPublicationIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.publication>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityPublicationIdVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityPublicationIdVariantsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentitySubstanceIdParticipantInQueryKey(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/substance/{id}/participant_in', params, keyArgs] as const
}

export function getBioentitySubstanceIdParticipantInQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitySubstanceIdParticipantInQueryKey>
  >({
    queryKey: getBioentitySubstanceIdParticipantInQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .substance(params)
        .participant_in.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitySubstanceIdParticipantIn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.substance>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitySubstanceIdParticipantInQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentitySubstanceIdParticipantInQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentitySubstanceIdRolesQueryKey(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/substance/{id}/roles', params, keyArgs] as const
}

export function getBioentitySubstanceIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitySubstanceIdRolesQueryKey>
  >({
    queryKey: getBioentitySubstanceIdRolesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .substance(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitySubstanceIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.substance>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitySubstanceIdRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentitySubstanceIdRolesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentitySubstanceIdTreatsQueryKey(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/substance/{id}/treats', params, keyArgs] as const
}

export function getBioentitySubstanceIdTreatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitySubstanceIdTreatsQueryKey>
  >({
    queryKey: getBioentitySubstanceIdTreatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .substance(params)
        .treats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitySubstanceIdTreats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.substance>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitySubstanceIdTreatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentitySubstanceIdTreatsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityVariantIdCasesQueryKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/cases', params, keyArgs] as const
}

export function getBioentityVariantIdCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityVariantIdCasesQueryKey>
  >({
    queryKey: getBioentityVariantIdCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .variant(params)
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityVariantIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.variant>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityVariantIdCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityVariantIdCasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityVariantIdDiseasesQueryKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/diseases', params, keyArgs] as const
}

export function getBioentityVariantIdDiseasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityVariantIdDiseasesQueryKey>
  >({
    queryKey: getBioentityVariantIdDiseasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .variant(params)
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityVariantIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.variant>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityVariantIdDiseasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityVariantIdDiseasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityVariantIdGenesQueryKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/genes', params, keyArgs] as const
}

export function getBioentityVariantIdGenesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityVariantIdGenesQueryKey>
  >({
    queryKey: getBioentityVariantIdGenesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .variant(params)
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityVariantIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.variant>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityVariantIdGenesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityVariantIdGenesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityVariantIdGenotypesQueryKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/genotypes', params, keyArgs] as const
}

export function getBioentityVariantIdGenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityVariantIdGenotypesQueryKey>
  >({
    queryKey: getBioentityVariantIdGenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .variant(params)
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityVariantIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.variant>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityVariantIdGenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityVariantIdGenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityVariantIdModelsQueryKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/models', params, keyArgs] as const
}

export function getBioentityVariantIdModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityVariantIdModelsQueryKey>
  >({
    queryKey: getBioentityVariantIdModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .variant(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityVariantIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.variant>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityVariantIdModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityVariantIdModelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityVariantIdPhenotypesQueryKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/phenotypes', params, keyArgs] as const
}

export function getBioentityVariantIdPhenotypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityVariantIdPhenotypesQueryKey>
  >({
    queryKey: getBioentityVariantIdPhenotypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .variant(params)
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityVariantIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.variant>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityVariantIdPhenotypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityVariantIdPhenotypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityVariantIdPublicationsQueryKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/publications', params, keyArgs] as const
}

export function getBioentityVariantIdPublicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityVariantIdPublicationsQueryKey>
  >({
    queryKey: getBioentityVariantIdPublicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentity
        .variant(params)
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityVariantIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity.variant>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityVariantIdPublicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityVariantIdPublicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityIdQueryKey(
  params: Parameters<typeof client.bioentity>[0],
  options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/{id}', params, keyArgs] as const
}

export function getBioentityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bioentity>[0],
  options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityIdQueryKey>
  >({
    queryKey: getBioentityIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bioentity(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.bioentity>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBioentityIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getBioentityIdAssociationsQueryKey(
  params: Parameters<typeof client.bioentity>[0],
  options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/{id}/associations', params, keyArgs] as const
}

export function getBioentityIdAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity>[0],
  options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityIdAssociationsQueryKey>
  >({
    queryKey: getBioentityIdAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bioentity(params)
        .associations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityIdAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityIdAssociationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityIdAssociationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentityTypeIdQueryKey(
  params: Parameters<typeof client.bioentity>[0],
  params2: Parameters<ReturnType<typeof client.bioentity>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/{type}/{id}', params, params2, keyArgs] as const
}

export function getBioentityTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity>[0],
  params2: Parameters<ReturnType<typeof client.bioentity>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentityTypeIdQueryKey>
  >({
    queryKey: getBioentityTypeIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bioentity(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBioentityTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bioentity>[0],
  params2: () => Parameters<ReturnType<typeof client.bioentity>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentityTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentityTypeIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentitysetAssociationsQueryKey(
  options?: Parameters<typeof client.bioentityset.associations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/associations', keyArgs] as const
}

export function getBioentitysetAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.associations.get>>['error'], null>,
>(options?: Parameters<typeof client.bioentityset.associations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitysetAssociationsQueryKey>
  >({
    queryKey: getBioentitysetAssociationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentityset.associations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitysetAssociations<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.associations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitysetAssociationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.associations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBioentitysetAssociationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBioentitysetDescriptorCountsQueryKey(
  options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/descriptor/counts', keyArgs] as const
}

export function getBioentitysetDescriptorCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitysetDescriptorCountsQueryKey>
  >({
    queryKey: getBioentitysetDescriptorCountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentityset.descriptor.counts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitysetDescriptorCounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitysetDescriptorCountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentitysetDescriptorCountsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentitysetGraphQueryKey(
  options?: Parameters<typeof client.bioentityset.graph.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/graph', keyArgs] as const
}

export function getBioentitysetGraphQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.graph.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.graph.get>>['error'], null>,
>(options?: Parameters<typeof client.bioentityset.graph.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bioentityset.graph.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitysetGraphQueryKey>
  >({
    queryKey: getBioentitysetGraphQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentityset.graph.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitysetGraph<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.graph.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.graph.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.graph.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitysetGraphQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.graph.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBioentitysetGraphQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBioentitysetHomologsIndexQueryKey(
  options?: Parameters<typeof client.bioentityset.homologs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/homologs/', keyArgs] as const
}

export function getBioentitysetHomologsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.homologs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.homologs.get>>['error'], null>,
>(options?: Parameters<typeof client.bioentityset.homologs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bioentityset.homologs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitysetHomologsIndexQueryKey>
  >({
    queryKey: getBioentitysetHomologsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentityset.homologs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitysetHomologsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.homologs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.homologs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.homologs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitysetHomologsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.homologs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBioentitysetHomologsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBioentitysetOverrepresentationQueryKey(
  options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/overrepresentation', keyArgs] as const
}

export function getBioentitysetOverrepresentationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitysetOverrepresentationQueryKey>
  >({
    queryKey: getBioentitysetOverrepresentationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentityset.overrepresentation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitysetOverrepresentation<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitysetOverrepresentationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBioentitysetOverrepresentationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBioentitysetSlimmerAnatomyQueryKey(
  options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/anatomy', keyArgs] as const
}

export function getBioentitysetSlimmerAnatomyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitysetSlimmerAnatomyQueryKey>
  >({
    queryKey: getBioentitysetSlimmerAnatomyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentityset.slimmer.anatomy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitysetSlimmerAnatomy<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitysetSlimmerAnatomyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBioentitysetSlimmerAnatomyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBioentitysetSlimmerFunctionQueryKey(
  options: Parameters<typeof client.bioentityset.slimmer.function.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/function', keyArgs] as const
}

export function getBioentitysetSlimmerFunctionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.bioentityset.slimmer.function.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitysetSlimmerFunctionQueryKey>
  >({
    queryKey: getBioentitysetSlimmerFunctionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentityset.slimmer.function.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitysetSlimmerFunction<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitysetSlimmerFunctionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bioentityset.slimmer.function.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBioentitysetSlimmerFunctionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBioentitysetSlimmerPhenotypeQueryKey(
  options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/phenotype', keyArgs] as const
}

export function getBioentitysetSlimmerPhenotypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBioentitysetSlimmerPhenotypeQueryKey>
  >({
    queryKey: getBioentitysetSlimmerPhenotypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bioentityset.slimmer.phenotype.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBioentitysetSlimmerPhenotype<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBioentitysetSlimmerPhenotypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBioentitysetSlimmerPhenotypeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCamActivityQueryKey(options?: Parameters<typeof client.cam.activity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/activity', keyArgs] as const
}

export function getCamActivityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.activity.get>>['error'], null>,
>(options?: Parameters<typeof client.cam.activity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCamActivityQueryKey>
  >({
    queryKey: getCamActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCamActivity<
  TData = Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.activity.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCamActivityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.activity.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamActivityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCamInstanceIdQueryKey(
  params: Parameters<typeof client.cam.instance>[0],
  options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/instance/{id}', params, keyArgs] as const
}

export function getCamInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cam.instance>[0],
  options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCamInstanceIdQueryKey>
  >({
    queryKey: getCamInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam
        .instance(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCamInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cam.instance>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCamInstanceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamInstanceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCamInstancesQueryKey() {
  return ['cam', '/cam/instances'] as const
}

export function getCamInstancesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.instances.get>>['error'], null>,
>(options?: Parameters<typeof client.cam.instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCamInstancesQueryKey>
  >({
    queryKey: getCamInstancesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCamInstances<
  TData = Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.instances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCamInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.instances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCamModelQueryKey() {
  return ['cam', '/cam/model'] as const
}

export function getCamModelQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.get>>['error'], null>,
>(options?: Parameters<typeof client.cam.model.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCamModelQueryKey>
  >({
    queryKey: getCamModelQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam.model.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCamModel<
  TData = Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCamModelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamModelQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCamModelContributorsQueryKey() {
  return ['cam', '/cam/model/contributors'] as const
}

export function getCamModelContributorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.contributors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.contributors.get>>['error'], null>,
>(options?: Parameters<typeof client.cam.model.contributors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cam.model.contributors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCamModelContributorsQueryKey>
  >({
    queryKey: getCamModelContributorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam.model.contributors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCamModelContributors<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.contributors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.contributors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cam.model.contributors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCamModelContributorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.contributors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamModelContributorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCamModelPropertiesQueryKey(
  options?: Parameters<typeof client.cam.model.properties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/properties', keyArgs] as const
}

export function getCamModelPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.properties.get>>['error'], null>,
>(options?: Parameters<typeof client.cam.model.properties.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cam.model.properties.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCamModelPropertiesQueryKey>
  >({
    queryKey: getCamModelPropertiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam.model.properties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCamModelProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.properties.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cam.model.properties.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCamModelPropertiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.properties.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamModelPropertiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCamModelPropertyValuesQueryKey(
  options?: Parameters<typeof client.cam.model.property_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/property_values', keyArgs] as const
}

export function getCamModelPropertyValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.property_values.get>>['error'], null>,
>(options?: Parameters<typeof client.cam.model.property_values.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCamModelPropertyValuesQueryKey>
  >({
    queryKey: getCamModelPropertyValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam.model.property_values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCamModelPropertyValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.property_values.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCamModelPropertyValuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.property_values.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamModelPropertyValuesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCamModelQueryQueryKey(
  options?: Parameters<typeof client.cam.model.query.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/query', keyArgs] as const
}

export function getCamModelQueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.query.get>>['error'], null>,
>(options?: Parameters<typeof client.cam.model.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCamModelQueryQueryKey>
  >({
    queryKey: getCamModelQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam.model.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCamModelQuery<
  TData = Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.query.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCamModelQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.query.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamModelQueryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCamModelIdQueryKey(params: Parameters<typeof client.cam.model>[0]) {
  return ['cam', '/cam/model/{id}', params] as const
}

export function getCamModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cam.model>[0],
  options?: Parameters<ReturnType<typeof client.cam.model>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCamModelIdQueryKey>
  >({
    queryKey: getCamModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam
        .model(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCamModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.cam.model>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCamModelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cam.model>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamModelIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCamPhysicalInteractionQueryKey(
  options?: Parameters<typeof client.cam.physical_interaction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/physical_interaction', keyArgs] as const
}

export function getCamPhysicalInteractionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.physical_interaction.get>>['error'], null>,
>(options?: Parameters<typeof client.cam.physical_interaction.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCamPhysicalInteractionQueryKey>
  >({
    queryKey: getCamPhysicalInteractionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cam.physical_interaction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCamPhysicalInteraction<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.physical_interaction.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCamPhysicalInteractionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.physical_interaction.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCamPhysicalInteractionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEvidenceGraphIdQueryKey(params: Parameters<typeof client.evidence.graph>[0]) {
  return ['evidence', '/evidence/graph/{id}', params] as const
}

export function getEvidenceGraphIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evidence.graph>[0],
  options?: Parameters<ReturnType<typeof client.evidence.graph>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvidenceGraphIdQueryKey>
  >({
    queryKey: getEvidenceGraphIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.evidence
        .graph(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEvidenceGraphId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.evidence.graph>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEvidenceGraphIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.evidence.graph>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEvidenceGraphIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getEvidenceGraphIdTableQueryKey(
  params: Parameters<typeof client.evidence.graph>[0],
  options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['evidence', '/evidence/graph/{id}/table', params, keyArgs] as const
}

export function getEvidenceGraphIdTableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evidence.graph>[0],
  options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvidenceGraphIdTableQueryKey>
  >({
    queryKey: getEvidenceGraphIdTableQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.evidence
        .graph(params)
        .table.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEvidenceGraphIdTable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.evidence.graph>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEvidenceGraphIdTableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEvidenceGraphIdTableQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGenomeFeaturesWithinBuildReferenceBeginEndQueryKey(
  params: Parameters<typeof client.genome.features.within>[0],
  params2: Parameters<ReturnType<typeof client.genome.features.within>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>[0],
) {
  return [
    'genome',
    '/genome/features/within/{build}/{reference}/{begin}/{end}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getGenomeFeaturesWithinBuildReferenceBeginEndQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genome.features.within>[0],
  params2: Parameters<ReturnType<typeof client.genome.features.within>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGenomeFeaturesWithinBuildReferenceBeginEndQueryKey>
  >({
    queryKey: getGenomeFeaturesWithinBuildReferenceBeginEndQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genome.features
        .within(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGenomeFeaturesWithinBuildReferenceBeginEnd<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.genome.features.within>[0],
  params2: () => Parameters<ReturnType<typeof client.genome.features.within>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenomeFeaturesWithinBuildReferenceBeginEndQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGenomeFeaturesWithinBuildReferenceBeginEndQueryOptions<TData, TError>(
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

export function getGraphEdgesFromIdQueryKey(
  params: Parameters<typeof client.graph.edges.from>[0],
  options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['graph', '/graph/edges/from/{id}', params, keyArgs] as const
}

export function getGraphEdgesFromIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.graph.edges.from>[0],
  options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGraphEdgesFromIdQueryKey>
  >({
    queryKey: getGraphEdgesFromIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.graph.edges
        .from(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGraphEdgesFromId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.graph.edges.from>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGraphEdgesFromIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGraphEdgesFromIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGraphNodeIdQueryKey(params: Parameters<typeof client.graph.node>[0]) {
  return ['graph', '/graph/node/{id}', params] as const
}

export function getGraphNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.graph.node>[0],
  options?: Parameters<ReturnType<typeof client.graph.node>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGraphNodeIdQueryKey>
  >({
    queryKey: getGraphNodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.graph
        .node(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGraphNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.graph.node>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGraphNodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.graph.node>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGraphNodeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getIdentifierMapperSourceTargetIndexQueryKey(
  params: Parameters<typeof client.identifier.mapper>[0],
  params2: Parameters<ReturnType<typeof client.identifier.mapper>>[0],
) {
  return ['identifier', '/identifier/mapper/{source}/{target}/', params, params2] as const
}

export function getIdentifierMapperSourceTargetIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.mapper>[0],
  params2: Parameters<ReturnType<typeof client.identifier.mapper>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdentifierMapperSourceTargetIndexQueryKey>
  >({
    queryKey: getIdentifierMapperSourceTargetIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.identifier
        .mapper(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIdentifierMapperSourceTargetIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.identifier.mapper>[0],
  params2: () => Parameters<ReturnType<typeof client.identifier.mapper>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdentifierMapperSourceTargetIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentifierMapperSourceTargetIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getIdentifierPrefixesIndexQueryKey() {
  return ['identifier', '/identifier/prefixes/'] as const
}

export function getIdentifierPrefixesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.identifier.prefixes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.identifier.prefixes.get>>['error'], null>,
>(options?: Parameters<typeof client.identifier.prefixes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.identifier.prefixes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIdentifierPrefixesIndexQueryKey>
  >({
    queryKey: getIdentifierPrefixesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.identifier.prefixes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIdentifierPrefixesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.identifier.prefixes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.identifier.prefixes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.identifier.prefixes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdentifierPrefixesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.identifier.prefixes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdentifierPrefixesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIdentifierPrefixesContractUriQueryKey(
  params: Parameters<typeof client.identifier.prefixes.contract>[0],
) {
  return ['identifier', '/identifier/prefixes/contract/{uri}', params] as const
}

export function getIdentifierPrefixesContractUriQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.prefixes.contract>[0],
  options?: Parameters<ReturnType<typeof client.identifier.prefixes.contract>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdentifierPrefixesContractUriQueryKey>
  >({
    queryKey: getIdentifierPrefixesContractUriQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.identifier.prefixes
        .contract(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIdentifierPrefixesContractUri<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.identifier.prefixes.contract>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdentifierPrefixesContractUriQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identifier.prefixes.contract>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentifierPrefixesContractUriQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIdentifierPrefixesExpandIdQueryKey(
  params: Parameters<typeof client.identifier.prefixes.expand>[0],
) {
  return ['identifier', '/identifier/prefixes/expand/{id}', params] as const
}

export function getIdentifierPrefixesExpandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.prefixes.expand>[0],
  options?: Parameters<ReturnType<typeof client.identifier.prefixes.expand>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdentifierPrefixesExpandIdQueryKey>
  >({
    queryKey: getIdentifierPrefixesExpandIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.identifier.prefixes
        .expand(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIdentifierPrefixesExpandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.identifier.prefixes.expand>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdentifierPrefixesExpandIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identifier.prefixes.expand>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdentifierPrefixesExpandIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIndividualPedigreeIdQueryKey(
  params: Parameters<typeof client.individual.pedigree>[0],
) {
  return ['individual', '/individual/pedigree/{id}', params] as const
}

export function getIndividualPedigreeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individual.pedigree>[0],
  options?: Parameters<ReturnType<typeof client.individual.pedigree>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualPedigreeIdQueryKey>
  >({
    queryKey: getIndividualPedigreeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.individual
        .pedigree(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndividualPedigreeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.individual.pedigree>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualPedigreeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individual.pedigree>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndividualPedigreeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIndividualIdQueryKey(params: Parameters<typeof client.individual>[0]) {
  return ['individual', '/individual/{id}', params] as const
}

export function getIndividualIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.individual>[0],
  options?: Parameters<ReturnType<typeof client.individual>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndividualIdQueryKey>
  >({
    queryKey: getIndividualIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .individual(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndividualId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.individual>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndividualIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individual>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndividualIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMartCaseObjectCategoryTaxonQueryKey(
  params: Parameters<typeof client.mart.case>[0],
  params2: Parameters<ReturnType<typeof client.mart.case>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mart', '/mart/case/{object_category}/{taxon}', params, params2, keyArgs] as const
}

export function getMartCaseObjectCategoryTaxonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.case>[0],
  params2: Parameters<ReturnType<typeof client.mart.case>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMartCaseObjectCategoryTaxonQueryKey>
  >({
    queryKey: getMartCaseObjectCategoryTaxonQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mart
        .case(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMartCaseObjectCategoryTaxon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mart.case>[0],
  params2: () => Parameters<ReturnType<typeof client.mart.case>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMartCaseObjectCategoryTaxonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMartCaseObjectCategoryTaxonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMartDiseaseObjectCategoryTaxonQueryKey(
  params: Parameters<typeof client.mart.disease>[0],
  params2: Parameters<ReturnType<typeof client.mart.disease>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mart', '/mart/disease/{object_category}/{taxon}', params, params2, keyArgs] as const
}

export function getMartDiseaseObjectCategoryTaxonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.disease>[0],
  params2: Parameters<ReturnType<typeof client.mart.disease>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMartDiseaseObjectCategoryTaxonQueryKey>
  >({
    queryKey: getMartDiseaseObjectCategoryTaxonQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mart
        .disease(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMartDiseaseObjectCategoryTaxon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mart.disease>[0],
  params2: () => Parameters<ReturnType<typeof client.mart.disease>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMartDiseaseObjectCategoryTaxonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMartDiseaseObjectCategoryTaxonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMartGeneObjectCategoryTaxonQueryKey(
  params: Parameters<typeof client.mart.gene>[0],
  params2: Parameters<ReturnType<typeof client.mart.gene>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mart', '/mart/gene/{object_category}/{taxon}', params, params2, keyArgs] as const
}

export function getMartGeneObjectCategoryTaxonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.gene>[0],
  params2: Parameters<ReturnType<typeof client.mart.gene>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMartGeneObjectCategoryTaxonQueryKey>
  >({
    queryKey: getMartGeneObjectCategoryTaxonQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mart
        .gene(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMartGeneObjectCategoryTaxon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mart.gene>[0],
  params2: () => Parameters<ReturnType<typeof client.mart.gene>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMartGeneObjectCategoryTaxonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMartGeneObjectCategoryTaxonQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMartOrthologTaxon1Taxon2QueryKey(
  params: Parameters<typeof client.mart.ortholog>[0],
  params2: Parameters<ReturnType<typeof client.mart.ortholog>>[0],
) {
  return ['mart', '/mart/ortholog/{taxon1}/{taxon2}', params, params2] as const
}

export function getMartOrthologTaxon1Taxon2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.ortholog>[0],
  params2: Parameters<ReturnType<typeof client.mart.ortholog>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMartOrthologTaxon1Taxon2QueryKey>
  >({
    queryKey: getMartOrthologTaxon1Taxon2QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mart
        .ortholog(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMartOrthologTaxon1Taxon2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mart.ortholog>[0],
  params2: () => Parameters<ReturnType<typeof client.mart.ortholog>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMartOrthologTaxon1Taxon2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMartOrthologTaxon1Taxon2QueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMartParalogTaxon1Taxon2QueryKey(
  params: Parameters<typeof client.mart.paralog>[0],
  params2: Parameters<ReturnType<typeof client.mart.paralog>>[0],
) {
  return ['mart', '/mart/paralog/{taxon1}/{taxon2}', params, params2] as const
}

export function getMartParalogTaxon1Taxon2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.paralog>[0],
  params2: Parameters<ReturnType<typeof client.mart.paralog>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMartParalogTaxon1Taxon2QueryKey>
  >({
    queryKey: getMartParalogTaxon1Taxon2QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mart
        .paralog(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMartParalogTaxon1Taxon2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mart.paralog>[0],
  params2: () => Parameters<ReturnType<typeof client.mart.paralog>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMartParalogTaxon1Taxon2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMartParalogTaxon1Taxon2QueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMetadataDatasetsQueryKey() {
  return ['metadata', '/metadata/datasets'] as const
}

export function getMetadataDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.metadata.datasets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.datasets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataDatasetsQueryKey>
  >({
    queryKey: getMetadataDatasetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.datasets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.datasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataDatasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.datasets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetadataDatasetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMmeDiseaseMutationKey() {
  return ['mme', '/mme/disease', 'POST'] as const
}

export function getPostMmeDiseaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.disease.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mme.disease.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mme.disease.post>[0]
      options?: Parameters<typeof client.mme.disease.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMmeDiseaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mme.disease.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMmeDisease<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.disease.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.disease.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.disease.post>[0]
            options?: Parameters<typeof client.mme.disease.post>[1]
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
    const mutationDefaults = getPostMmeDiseaseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMmeFlyMutationKey() {
  return ['mme', '/mme/fly', 'POST'] as const
}

export function getPostMmeFlyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.fly.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mme.fly.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mme.fly.post>[0]
      options?: Parameters<typeof client.mme.fly.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMmeFlyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mme.fly.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMmeFly<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.fly.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.fly.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.fly.post>[0]
            options?: Parameters<typeof client.mme.fly.post>[1]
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
    const mutationDefaults = getPostMmeFlyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMmeMouseMutationKey() {
  return ['mme', '/mme/mouse', 'POST'] as const
}

export function getPostMmeMouseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.mouse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mme.mouse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mme.mouse.post>[0]
      options?: Parameters<typeof client.mme.mouse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMmeMouseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mme.mouse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMmeMouse<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.mouse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.mouse.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.mouse.post>[0]
            options?: Parameters<typeof client.mme.mouse.post>[1]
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
    const mutationDefaults = getPostMmeMouseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMmeNematodeMutationKey() {
  return ['mme', '/mme/nematode', 'POST'] as const
}

export function getPostMmeNematodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.nematode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mme.nematode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mme.nematode.post>[0]
      options?: Parameters<typeof client.mme.nematode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMmeNematodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mme.nematode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMmeNematode<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.nematode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.nematode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.nematode.post>[0]
            options?: Parameters<typeof client.mme.nematode.post>[1]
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
    const mutationDefaults = getPostMmeNematodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMmeZebrafishMutationKey() {
  return ['mme', '/mme/zebrafish', 'POST'] as const
}

export function getPostMmeZebrafishMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.zebrafish.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mme.zebrafish.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mme.zebrafish.post>[0]
      options?: Parameters<typeof client.mme.zebrafish.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMmeZebrafishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mme.zebrafish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMmeZebrafish<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.zebrafish.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.zebrafish.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.zebrafish.post>[0]
            options?: Parameters<typeof client.mme.zebrafish.post>[1]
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
    const mutationDefaults = getPostMmeZebrafishMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNlpAnnotateIndexQueryKey(
  options?: Parameters<typeof client.nlp.annotate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nlp', '/nlp/annotate/', keyArgs] as const
}

export function getNlpAnnotateIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.get>>['error'], null>,
>(options?: Parameters<typeof client.nlp.annotate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNlpAnnotateIndexQueryKey>
  >({
    queryKey: getNlpAnnotateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nlp.annotate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNlpAnnotateIndex<
  TData = Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNlpAnnotateIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nlp.annotate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNlpAnnotateIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostNlpAnnotateIndexMutationKey() {
  return ['nlp', '/nlp/annotate/', 'POST'] as const
}

export function getPostNlpAnnotateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.nlp.annotate.post>[0]
      options?: Parameters<typeof client.nlp.annotate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNlpAnnotateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nlp.annotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNlpAnnotateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.nlp.annotate.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.nlp.annotate.post>[0]
            options?: Parameters<typeof client.nlp.annotate.post>[1]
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
    const mutationDefaults = getPostNlpAnnotateIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNlpAnnotateEntitiesQueryKey(
  options?: Parameters<typeof client.nlp.annotate.entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nlp', '/nlp/annotate/entities', keyArgs] as const
}

export function getNlpAnnotateEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.nlp.annotate.entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNlpAnnotateEntitiesQueryKey>
  >({
    queryKey: getNlpAnnotateEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nlp.annotate.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNlpAnnotateEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNlpAnnotateEntitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nlp.annotate.entities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNlpAnnotateEntitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostNlpAnnotateEntitiesMutationKey() {
  return ['nlp', '/nlp/annotate/entities', 'POST'] as const
}

export function getPostNlpAnnotateEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.entities.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.nlp.annotate.entities.post>[0]
      options?: Parameters<typeof client.nlp.annotate.entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNlpAnnotateEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nlp.annotate.entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNlpAnnotateEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.nlp.annotate.entities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.nlp.annotate.entities.post>[0]
            options?: Parameters<typeof client.nlp.annotate.entities.post>[1]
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
    const mutationDefaults = getPostNlpAnnotateEntitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOntolIdentifierIndexQueryKey(
  options: Parameters<typeof client.ontol.identifier.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontol', '/ontol/identifier/', keyArgs] as const
}

export function getOntolIdentifierIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.get>>['error'], null>,
>(options: Parameters<typeof client.ontol.identifier.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOntolIdentifierIndexQueryKey>
  >({
    queryKey: getOntolIdentifierIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontol.identifier.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOntolIdentifierIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOntolIdentifierIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ontol.identifier.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOntolIdentifierIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOntolIdentifierIndexMutationKey() {
  return ['ontol', '/ontol/identifier/', 'POST'] as const
}

export function getPostOntolIdentifierIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ontol.identifier.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.ontol.identifier.post>[0]
      options: Parameters<typeof client.ontol.identifier.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOntolIdentifierIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ontol.identifier.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOntolIdentifierIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ontol.identifier.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.ontol.identifier.post>[0]
            options: Parameters<typeof client.ontol.identifier.post>[1]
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
    const mutationDefaults = getPostOntolIdentifierIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryKey(
  params: Parameters<typeof client.ontol.information_content>[0],
  params2: Parameters<ReturnType<typeof client.ontol.information_content>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ontol',
    '/ontol/information_content/{subject_category}/{object_category}/{subject_taxon}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontol.information_content>[0],
  params2: Parameters<ReturnType<typeof client.ontol.information_content>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryKey>
  >({
    queryKey: getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontol
        .information_content(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontol.information_content>[0],
  params2: () => Parameters<ReturnType<typeof client.ontol.information_content>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOntolLabelerIndexQueryKey(
  options: Parameters<typeof client.ontol.labeler.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontol', '/ontol/labeler/', keyArgs] as const
}

export function getOntolLabelerIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.labeler.get>>['error'], null>,
>(options: Parameters<typeof client.ontol.labeler.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOntolLabelerIndexQueryKey>
  >({
    queryKey: getOntolLabelerIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontol.labeler.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOntolLabelerIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.labeler.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOntolLabelerIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ontol.labeler.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOntolLabelerIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOntolSubgraphOntologyNodeQueryKey(
  params: Parameters<typeof client.ontol.subgraph>[0],
  params2: Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontol', '/ontol/subgraph/{ontology}/{node}', params, params2, keyArgs] as const
}

export function getOntolSubgraphOntologyNodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontol.subgraph>[0],
  params2: Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntolSubgraphOntologyNodeQueryKey>
  >({
    queryKey: getOntolSubgraphOntologyNodeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontol
        .subgraph(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOntolSubgraphOntologyNode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontol.subgraph>[0],
  params2: () => Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntolSubgraphOntologyNodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOntolSubgraphOntologyNodeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOntolSubgraphOntologyNodeMutationKey() {
  return ['ontol', '/ontol/subgraph/{ontology}/{node}', 'POST'] as const
}

export function getPostOntolSubgraphOntologyNodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ontol.subgraph>[0],
  params2: Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOntolSubgraphOntologyNodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ontol.subgraph(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOntolSubgraphOntologyNode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ontol.subgraph>[0],
  params2: () => Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[1]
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
    const mutationDefaults = getPostOntolSubgraphOntologyNodeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOntologySharedSubjectObjectQueryKey(
  params: Parameters<typeof client.ontology.shared>[0],
  params2: Parameters<ReturnType<typeof client.ontology.shared>>[0],
) {
  return ['ontology', '/ontology/shared/{subject}/{object}', params, params2] as const
}

export function getOntologySharedSubjectObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.shared>[0],
  params2: Parameters<ReturnType<typeof client.ontology.shared>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntologySharedSubjectObjectQueryKey>
  >({
    queryKey: getOntologySharedSubjectObjectQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .shared(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOntologySharedSubjectObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontology.shared>[0],
  params2: () => Parameters<ReturnType<typeof client.ontology.shared>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntologySharedSubjectObjectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOntologySharedSubjectObjectQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOntologySubsetIdQueryKey(params: Parameters<typeof client.ontology.subset>[0]) {
  return ['ontology', '/ontology/subset/{id}', params] as const
}

export function getOntologySubsetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.subset>[0],
  options?: Parameters<ReturnType<typeof client.ontology.subset>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntologySubsetIdQueryKey>
  >({
    queryKey: getOntologySubsetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .subset(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOntologySubsetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontology.subset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntologySubsetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.subset>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOntologySubsetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOntologyTermIdQueryKey(params: Parameters<typeof client.ontology.term>[0]) {
  return ['ontology', '/ontology/term/{id}', params] as const
}

export function getOntologyTermIdQueryOptions<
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
    ReturnType<typeof getOntologyTermIdQueryKey>
  >({
    queryKey: getOntologyTermIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .term(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOntologyTermId<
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
          ReturnType<typeof getOntologyTermIdQueryKey>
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
    return { ...getOntologyTermIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOntologyTermIdGraphQueryKey(
  params: Parameters<typeof client.ontology.term>[0],
  options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontology', '/ontology/term/{id}/graph', params, keyArgs] as const
}

export function getOntologyTermIdGraphQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntologyTermIdGraphQueryKey>
  >({
    queryKey: getOntologyTermIdGraphQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .term(params)
        .graph.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOntologyTermIdGraph<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontology.term>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntologyTermIdGraphQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOntologyTermIdGraphQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOntologyTermIdSubgraphQueryKey(
  params: Parameters<typeof client.ontology.term>[0],
  options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontology', '/ontology/term/{id}/subgraph', params, keyArgs] as const
}

export function getOntologyTermIdSubgraphQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntologyTermIdSubgraphQueryKey>
  >({
    queryKey: getOntologyTermIdSubgraphQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .term(params)
        .subgraph.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOntologyTermIdSubgraph<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontology.term>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntologyTermIdSubgraphQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOntologyTermIdSubgraphQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOntologyTermIdSubsetsQueryKey(
  params: Parameters<typeof client.ontology.term>[0],
) {
  return ['ontology', '/ontology/term/{id}/subsets', params] as const
}

export function getOntologyTermIdSubsetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: Parameters<ReturnType<typeof client.ontology.term>['subsets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOntologyTermIdSubsetsQueryKey>
  >({
    queryKey: getOntologyTermIdSubsetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ontology
        .term(params)
        .subsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOntologyTermIdSubsets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ontology.term>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOntologyTermIdSubsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['subsets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOntologyTermIdSubsetsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOwlOntologyDlqueryQueryQueryKey(
  params: Parameters<typeof client.owl.ontology.dlquery>[0],
) {
  return ['owl', '/owl/ontology/dlquery/{query}', params] as const
}

export function getOwlOntologyDlqueryQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owl.ontology.dlquery>[0],
  options?: Parameters<ReturnType<typeof client.owl.ontology.dlquery>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwlOntologyDlqueryQueryQueryKey>
  >({
    queryKey: getOwlOntologyDlqueryQueryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.owl.ontology
        .dlquery(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOwlOntologyDlqueryQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.owl.ontology.dlquery>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOwlOntologyDlqueryQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owl.ontology.dlquery>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOwlOntologyDlqueryQueryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOwlOntologySparqlQueryQueryKey(
  params: Parameters<typeof client.owl.ontology.sparql>[0],
) {
  return ['owl', '/owl/ontology/sparql/{query}', params] as const
}

export function getOwlOntologySparqlQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owl.ontology.sparql>[0],
  options?: Parameters<ReturnType<typeof client.owl.ontology.sparql>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwlOntologySparqlQueryQueryKey>
  >({
    queryKey: getOwlOntologySparqlQueryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.owl.ontology
        .sparql(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOwlOntologySparqlQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.owl.ontology.sparql>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOwlOntologySparqlQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owl.ontology.sparql>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOwlOntologySparqlQueryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPairSimJaccardId1Id2QueryKey(
  params: Parameters<typeof client.pair.sim.jaccard>[0],
  params2: Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pair', '/pair/sim/jaccard/{id1}/{id2}', params, params2, keyArgs] as const
}

export function getPairSimJaccardId1Id2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pair.sim.jaccard>[0],
  params2: Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPairSimJaccardId1Id2QueryKey>
  >({
    queryKey: getPairSimJaccardId1Id2QueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pair.sim
        .jaccard(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPairSimJaccardId1Id2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pair.sim.jaccard>[0],
  params2: () => Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPairSimJaccardId1Id2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPairSimJaccardId1Id2QueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRelationUsageIndexQueryKey(
  options?: Parameters<typeof client.relation.usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/', keyArgs] as const
}

export function getRelationUsageIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.get>>['error'], null>,
>(options?: Parameters<typeof client.relation.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRelationUsageIndexQueryKey>
  >({
    queryKey: getRelationUsageIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.relation.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRelationUsageIndex<
  TData = Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRelationUsageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.relation.usage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRelationUsageIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRelationUsageBetweenSubjectCategoryObjectCategoryQueryKey(
  params: Parameters<typeof client.relation.usage.between>[0],
  params2: Parameters<ReturnType<typeof client.relation.usage.between>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'relation',
    '/relation/usage/between/{subject_category}/{object_category}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRelationUsageBetweenSubjectCategoryObjectCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.relation.usage.between>[0],
  params2: Parameters<ReturnType<typeof client.relation.usage.between>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelationUsageBetweenSubjectCategoryObjectCategoryQueryKey>
  >({
    queryKey: getRelationUsageBetweenSubjectCategoryObjectCategoryQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.relation.usage
        .between(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRelationUsageBetweenSubjectCategoryObjectCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.relation.usage.between>[0],
  params2: () => Parameters<ReturnType<typeof client.relation.usage.between>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRelationUsageBetweenSubjectCategoryObjectCategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRelationUsageBetweenSubjectCategoryObjectCategoryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRelationUsagePivotQueryKey(
  options?: Parameters<typeof client.relation.usage.pivot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/pivot', keyArgs] as const
}

export function getRelationUsagePivotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.relation.usage.pivot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>['error'], null>,
>(options?: Parameters<typeof client.relation.usage.pivot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRelationUsagePivotQueryKey>
  >({
    queryKey: getRelationUsagePivotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.relation.usage.pivot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRelationUsagePivot<
  TData = Extract<
    Awaited<ReturnType<typeof client.relation.usage.pivot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.relation.usage.pivot.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRelationUsagePivotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.relation.usage.pivot.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRelationUsagePivotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRelationUsagePivotLabelQueryKey(
  options?: Parameters<typeof client.relation.usage.pivot.label.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/pivot/label', keyArgs] as const
}

export function getRelationUsagePivotLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.relation.usage.pivot.label.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelationUsagePivotLabelQueryKey>
  >({
    queryKey: getRelationUsagePivotLabelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.relation.usage.pivot.label.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRelationUsagePivotLabel<
  TData = Extract<
    Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRelationUsagePivotLabelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.relation.usage.pivot.label.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRelationUsagePivotLabelQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchEntityAutocompleteTermQueryKey(
  params: Parameters<typeof client.search.entity.autocomplete>[0],
  options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/autocomplete/{term}', params, keyArgs] as const
}

export function getSearchEntityAutocompleteTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.entity.autocomplete>[0],
  options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchEntityAutocompleteTermQueryKey>
  >({
    queryKey: getSearchEntityAutocompleteTermQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.entity
        .autocomplete(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSearchEntityAutocompleteTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.search.entity.autocomplete>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchEntityAutocompleteTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSearchEntityAutocompleteTermQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSearchEntityHpoPlTermQueryKey(
  params: Parameters<(typeof client.search.entity)['hpo-pl']>[0],
  options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/hpo-pl/{term}', params, keyArgs] as const
}

export function getSearchEntityHpoPlTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.search.entity)['hpo-pl']>[0],
  options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchEntityHpoPlTermQueryKey>
  >({
    queryKey: getSearchEntityHpoPlTermQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.entity['hpo-pl'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchEntityHpoPlTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.search.entity)['hpo-pl']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchEntityHpoPlTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSearchEntityHpoPlTermQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSearchEntityTermQueryKey(
  params: Parameters<typeof client.search.entity>[0],
  options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/{term}', params, keyArgs] as const
}

export function getSearchEntityTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.entity>[0],
  options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchEntityTermQueryKey>
  >({
    queryKey: getSearchEntityTermQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search
        .entity(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSearchEntityTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.search.entity>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchEntityTermQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchEntityTermQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSimCompareQueryKey(options?: Parameters<typeof client.sim.compare.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/compare', keyArgs] as const
}

export function getSimCompareQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.get>>['error'], null>,
>(options?: Parameters<typeof client.sim.compare.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimCompareQueryKey>
  >({
    queryKey: getSimCompareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sim.compare.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimCompare<
  TData = Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSimCompareQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim.compare.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimCompareQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSimCompareMutationKey() {
  return ['sim', '/sim/compare', 'POST'] as const
}

export function getPostSimCompareMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sim.compare.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sim.compare.post>[0]
      options?: Parameters<typeof client.sim.compare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimCompareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim.compare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimCompare<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sim.compare.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sim.compare.post>[0]
            options?: Parameters<typeof client.sim.compare.post>[1]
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
    const mutationDefaults = getPostSimCompareMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimScoreQueryKey(options?: Parameters<typeof client.sim.score.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/score', keyArgs] as const
}

export function getSimScoreQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.get>>['error'], null>,
>(options?: Parameters<typeof client.sim.score.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimScoreQueryKey>
  >({
    queryKey: getSimScoreQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sim.score.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimScore<
  TData = Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSimScoreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim.score.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimScoreQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSimScoreMutationKey() {
  return ['sim', '/sim/score', 'POST'] as const
}

export function getPostSimScoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sim.score.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sim.score.post>[0]
      options?: Parameters<typeof client.sim.score.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sim.score.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimScore<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sim.score.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sim.score.post>[0]
            options?: Parameters<typeof client.sim.score.post>[1]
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
    const mutationDefaults = getPostSimScoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSimSearchQueryKey(options?: Parameters<typeof client.sim.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/search', keyArgs] as const
}

export function getSimSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.search.get>>['error'], null>,
>(options?: Parameters<typeof client.sim.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimSearchQueryKey>
  >({
    queryKey: getSimSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sim.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSimSearch<
  TData = Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSimSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSimSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVariationSetIndexQueryKey(
  options?: Parameters<typeof client.variation.set.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['variation', '/variation/set/', keyArgs] as const
}

export function getVariationSetIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.get>>['error'], null>,
>(options?: Parameters<typeof client.variation.set.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVariationSetIndexQueryKey>
  >({
    queryKey: getVariationSetIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.variation.set.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVariationSetIndex<
  TData = Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVariationSetIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variation.set.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVariationSetIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVariationSetIndexMutationKey() {
  return ['variation', '/variation/set/', 'POST'] as const
}

export function getPostVariationSetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.variation.set.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.variation.set.post>[0]
      options?: Parameters<typeof client.variation.set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVariationSetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variation.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVariationSetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.variation.set.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.variation.set.post>[0]
            options?: Parameters<typeof client.variation.set.post>[1]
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
    const mutationDefaults = getPostVariationSetIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVariationSetAnalyzeIdQueryKey(
  params: Parameters<typeof client.variation.set.analyze>[0],
) {
  return ['variation', '/variation/set/analyze/{id}', params] as const
}

export function getVariationSetAnalyzeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set.analyze>[0],
  options?: Parameters<ReturnType<typeof client.variation.set.analyze>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVariationSetAnalyzeIdQueryKey>
  >({
    queryKey: getVariationSetAnalyzeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.variation.set
        .analyze(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVariationSetAnalyzeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.variation.set.analyze>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVariationSetAnalyzeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variation.set.analyze>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVariationSetAnalyzeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVariationSetArchiveYearMonthDayQueryKey(
  params: Parameters<typeof client.variation.set.archive>[0],
  params2: Parameters<ReturnType<typeof client.variation.set.archive>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'variation',
    '/variation/set/archive/{year}/{month}/{day}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getVariationSetArchiveYearMonthDayQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set.archive>[0],
  params2: Parameters<ReturnType<typeof client.variation.set.archive>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVariationSetArchiveYearMonthDayQueryKey>
  >({
    queryKey: getVariationSetArchiveYearMonthDayQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.variation.set
        .archive(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVariationSetArchiveYearMonthDay<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.variation.set.archive>[0],
  params2: () => Parameters<ReturnType<typeof client.variation.set.archive>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVariationSetArchiveYearMonthDayQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVariationSetArchiveYearMonthDayQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVariationSetIdQueryKey(params: Parameters<typeof client.variation.set>[0]) {
  return ['variation', '/variation/set/{id}', params] as const
}

export function getVariationSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set>[0],
  options?: Parameters<ReturnType<typeof client.variation.set>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVariationSetIdQueryKey>
  >({
    queryKey: getVariationSetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.variation
        .set(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVariationSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.variation.set>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVariationSetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variation.set>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVariationSetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutVariationSetIdMutationKey() {
  return ['variation', '/variation/set/{id}', 'PUT'] as const
}

export function getPutVariationSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.variation.set>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variation.set>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.variation.set>['put']>[0]
      options?: Parameters<ReturnType<typeof client.variation.set>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVariationSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variation.set(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutVariationSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.variation.set>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variation.set>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.variation.set>['put']>[0]
            options?: Parameters<ReturnType<typeof client.variation.set>['put']>[1]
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
    const mutationDefaults = getPutVariationSetIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVariationSetIdMutationKey() {
  return ['variation', '/variation/set/{id}', 'DELETE'] as const
}

export function getDeleteVariationSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.variation.set>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variation.set>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.variation.set>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.variation.set>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVariationSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variation.set(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVariationSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.variation.set>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variation.set>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.variation.set>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.variation.set>['delete']>[1]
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
    const mutationDefaults = getDeleteVariationSetIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
