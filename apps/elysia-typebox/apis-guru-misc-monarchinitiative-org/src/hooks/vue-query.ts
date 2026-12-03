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
  params: MaybeRefOrGetter<Parameters<typeof client.association.between>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.association.between>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'association',
    '/association/between/{subject}/{object}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAssociationBetweenSubjectObjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.association.between>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.association.between>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationBetweenSubjectObjectQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.association
        .between(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationBetweenSubjectObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.association.between>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.association.between>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationBetweenSubjectObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssociationBetweenSubjectObjectQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.association
          .between(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationFindSubjectCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.association.find>[0]>,
  options?: Parameters<ReturnType<typeof client.association.find>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/find/{subject_category}', toValue(params), keyArgs] as const
}

export function getAssociationFindSubjectCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.association.find>[0]>,
  options?: Parameters<ReturnType<typeof client.association.find>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationFindSubjectCategoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.association
        .find(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationFindSubjectCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.association.find>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationFindSubjectCategoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association.find>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationFindSubjectCategoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.association
          .find(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationFindSubjectCategoryObjectCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.association.find>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.association.find>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'association',
    '/association/find/{subject_category}/{object_category}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAssociationFindSubjectCategoryObjectCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.association.find>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.association.find>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAssociationFindSubjectCategoryObjectCategoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.association
        .find(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationFindSubjectCategoryObjectCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.association.find>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.association.find>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationFindSubjectCategoryObjectCategoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssociationFindSubjectCategoryObjectCategoryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.association
          .find(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationFromSubjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.association.from>[0]>,
  options?: Parameters<ReturnType<typeof client.association.from>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/from/{subject}', toValue(params), keyArgs] as const
}

export function getAssociationFromSubjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.association.from>[0]>,
  options?: Parameters<ReturnType<typeof client.association.from>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationFromSubjectQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.association
        .from(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationFromSubject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.association.from>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationFromSubjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association.from>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationFromSubjectQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.association
          .from(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationToObjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.association.to>[0]>,
  options?: Parameters<ReturnType<typeof client.association.to>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/to/{object}', toValue(params), keyArgs] as const
}

export function getAssociationToObjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.association.to>[0]>,
  options?: Parameters<ReturnType<typeof client.association.to>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationToObjectQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.association
        .to(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationToObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.association.to>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationToObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association.to>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationToObjectQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.association
          .to(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationTypeAssociationTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.association.type>[0]>,
  options?: Parameters<ReturnType<typeof client.association.type>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/type/{association_type}', toValue(params), keyArgs] as const
}

export function getAssociationTypeAssociationTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.association.type>[0]>,
  options?: Parameters<ReturnType<typeof client.association.type>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationTypeAssociationTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.association
        .type(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationTypeAssociationType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.association.type>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationTypeAssociationTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationTypeAssociationTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.association
          .type(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.association>[0]>,
) {
  return ['association', '/association/{id}', toValue(params)] as const
}

export function getAssociationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.association>[0]>,
  options?: Parameters<ReturnType<typeof client.association>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .association(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.association>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.association>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .association(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityAnatomyIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.anatomy>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/anatomy/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityAnatomyIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.anatomy>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityAnatomyIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .anatomy(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityAnatomyIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.anatomy>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityAnatomyIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityAnatomyIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .anatomy(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityAnatomyIdGenesTaxidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.anatomy>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bioentity',
    '/bioentity/anatomy/{id}/genes/{taxid}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBioentityAnatomyIdGenesTaxidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.anatomy>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityAnatomyIdGenesTaxidQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .anatomy(toValue(params))
        .genes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityAnatomyIdGenesTaxid<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.anatomy>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityAnatomyIdGenesTaxidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBioentityAnatomyIdGenesTaxidQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .anatomy(toValue(params))
          .genes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityCaseIdDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/diseases', toValue(params), keyArgs] as const
}

export function getBioentityCaseIdDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityCaseIdDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .case(toValue(params))
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityCaseIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityCaseIdDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityCaseIdDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .case(toValue(params))
          .diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityCaseIdGenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/genotypes', toValue(params), keyArgs] as const
}

export function getBioentityCaseIdGenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityCaseIdGenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .case(toValue(params))
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityCaseIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityCaseIdGenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityCaseIdGenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .case(toValue(params))
          .genotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityCaseIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/models', toValue(params), keyArgs] as const
}

export function getBioentityCaseIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityCaseIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .case(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityCaseIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityCaseIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityCaseIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .case(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityCaseIdPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/phenotypes', toValue(params), keyArgs] as const
}

export function getBioentityCaseIdPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityCaseIdPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .case(toValue(params))
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityCaseIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityCaseIdPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityCaseIdPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .case(toValue(params))
          .phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityCaseIdVariantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/variants', toValue(params), keyArgs] as const
}

export function getBioentityCaseIdVariantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityCaseIdVariantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .case(toValue(params))
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityCaseIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityCaseIdVariantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityCaseIdVariantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .case(toValue(params))
          .variants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/cases', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .cases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdGenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/genotypes', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdGenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdGenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdGenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdGenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .genotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/models', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdModelsTaxonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bioentity',
    '/bioentity/disease/{id}/models/{taxon}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBioentityDiseaseIdModelsTaxonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdModelsTaxonQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .models(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdModelsTaxon<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdModelsTaxonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBioentityDiseaseIdModelsTaxonQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .models(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdPathwaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/pathways', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdPathwaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdPathwaysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .pathways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdPathways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdPathwaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdPathwaysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .pathways.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/phenotypes', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/publications', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdPublicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdPublications<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdPublicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdTreatmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/treatment', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdTreatmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdTreatmentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .treatment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdTreatment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdTreatmentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdTreatmentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .treatment.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityDiseaseIdVariantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/variants', toValue(params), keyArgs] as const
}

export function getBioentityDiseaseIdVariantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityDiseaseIdVariantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .disease(toValue(params))
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityDiseaseIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityDiseaseIdVariantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityDiseaseIdVariantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .disease(toValue(params))
          .variants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityFunctionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}', toValue(params), keyArgs] as const
}

export function getBioentityFunctionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityFunctionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .function(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityFunctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityFunctionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityFunctionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .function(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityFunctionIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityFunctionIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityFunctionIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .function(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityFunctionIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityFunctionIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityFunctionIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .function(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityFunctionIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/publications', toValue(params), keyArgs] as const
}

export function getBioentityFunctionIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityFunctionIdPublicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .function(toValue(params))
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityFunctionIdPublications<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityFunctionIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityFunctionIdPublicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .function(toValue(params))
          .publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityFunctionIdTaxonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/taxons', toValue(params), keyArgs] as const
}

export function getBioentityFunctionIdTaxonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityFunctionIdTaxonsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .function(toValue(params))
        .taxons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityFunctionIdTaxons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.function>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityFunctionIdTaxonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityFunctionIdTaxonsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .function(toValue(params))
          .taxons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdAnatomyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/anatomy', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdAnatomyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdAnatomyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .anatomy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdAnatomy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdAnatomyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdAnatomyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .anatomy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/cases', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .cases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/diseases', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdExpressionAnatomyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/expression/anatomy', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdExpressionAnatomyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdExpressionAnatomyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .expression.anatomy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdExpressionAnatomy<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdExpressionAnatomyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdExpressionAnatomyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .expression.anatomy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdFunctionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/function', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdFunctionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdFunctionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .function.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdFunction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdFunctionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdFunctionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .function.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdGenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/genotypes', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdGenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdGenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdGenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdGenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .genotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdHomologsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/homologs', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdHomologsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdHomologsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .homologs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdHomologs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdHomologsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdHomologsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .homologs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdInteractionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/interactions', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdInteractionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdInteractionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .interactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdInteractions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdInteractionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdInteractionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .interactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/models', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdOrthologDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/ortholog/diseases', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdOrthologDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdOrthologDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .ortholog.diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdOrthologDiseases<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdOrthologDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdOrthologDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .ortholog.diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdOrthologPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<
    ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bioentity',
    '/bioentity/gene/{id}/ortholog/phenotypes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBioentityGeneIdOrthologPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<
    ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdOrthologPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .ortholog.phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdOrthologPhenotypes<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdOrthologPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdOrthologPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .ortholog.phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdPathwaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/pathways', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdPathwaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdPathwaysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .pathways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdPathways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdPathwaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdPathwaysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .pathways.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/phenotypes', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/publications', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdPublicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdPublicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGeneIdVariantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/variants', toValue(params), keyArgs] as const
}

export function getBioentityGeneIdVariantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGeneIdVariantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .gene(toValue(params))
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGeneIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.gene>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGeneIdVariantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGeneIdVariantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .gene(toValue(params))
          .variants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGenotypeIdCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/cases', toValue(params), keyArgs] as const
}

export function getBioentityGenotypeIdCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGenotypeIdCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .genotype(toValue(params))
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGenotypeIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGenotypeIdCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGenotypeIdCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .genotype(toValue(params))
          .cases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGenotypeIdDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/diseases', toValue(params), keyArgs] as const
}

export function getBioentityGenotypeIdDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGenotypeIdDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .genotype(toValue(params))
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGenotypeIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGenotypeIdDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGenotypeIdDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .genotype(toValue(params))
          .diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGenotypeIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityGenotypeIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGenotypeIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .genotype(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGenotypeIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGenotypeIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGenotypeIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .genotype(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGenotypeIdGenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/genotypes', toValue(params), keyArgs] as const
}

export function getBioentityGenotypeIdGenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGenotypeIdGenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .genotype(toValue(params))
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGenotypeIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGenotypeIdGenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGenotypeIdGenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .genotype(toValue(params))
          .genotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGenotypeIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/models', toValue(params), keyArgs] as const
}

export function getBioentityGenotypeIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGenotypeIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .genotype(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGenotypeIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGenotypeIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGenotypeIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .genotype(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGenotypeIdPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/phenotypes', toValue(params), keyArgs] as const
}

export function getBioentityGenotypeIdPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGenotypeIdPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .genotype(toValue(params))
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGenotypeIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGenotypeIdPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGenotypeIdPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .genotype(toValue(params))
          .phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGenotypeIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/publications', toValue(params), keyArgs] as const
}

export function getBioentityGenotypeIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGenotypeIdPublicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .genotype(toValue(params))
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGenotypeIdPublications<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGenotypeIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGenotypeIdPublicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .genotype(toValue(params))
          .publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGenotypeIdVariantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/variants', toValue(params), keyArgs] as const
}

export function getBioentityGenotypeIdVariantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGenotypeIdVariantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .genotype(toValue(params))
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGenotypeIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.genotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGenotypeIdVariantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGenotypeIdVariantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .genotype(toValue(params))
          .variants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityGotermIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.goterm>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/goterm/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityGotermIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.goterm>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityGotermIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .goterm(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityGotermIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.goterm>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityGotermIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityGotermIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .goterm(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityModelIdCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/cases', toValue(params), keyArgs] as const
}

export function getBioentityModelIdCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityModelIdCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .model(toValue(params))
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityModelIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityModelIdCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityModelIdCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .model(toValue(params))
          .cases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityModelIdDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/diseases', toValue(params), keyArgs] as const
}

export function getBioentityModelIdDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityModelIdDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .model(toValue(params))
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityModelIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityModelIdDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityModelIdDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .model(toValue(params))
          .diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityModelIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityModelIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityModelIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .model(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityModelIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityModelIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityModelIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .model(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityModelIdGenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/genotypes', toValue(params), keyArgs] as const
}

export function getBioentityModelIdGenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityModelIdGenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .model(toValue(params))
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityModelIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityModelIdGenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityModelIdGenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .model(toValue(params))
          .genotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityModelIdPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/phenotypes', toValue(params), keyArgs] as const
}

export function getBioentityModelIdPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityModelIdPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .model(toValue(params))
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityModelIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityModelIdPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityModelIdPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .model(toValue(params))
          .phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityModelIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/publications', toValue(params), keyArgs] as const
}

export function getBioentityModelIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityModelIdPublicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .model(toValue(params))
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityModelIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityModelIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityModelIdPublicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .model(toValue(params))
          .publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityModelIdVariantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/variants', toValue(params), keyArgs] as const
}

export function getBioentityModelIdVariantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityModelIdVariantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .model(toValue(params))
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityModelIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.model>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityModelIdVariantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityModelIdVariantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .model(toValue(params))
          .variants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPathwayIdDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/diseases', toValue(params), keyArgs] as const
}

export function getBioentityPathwayIdDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPathwayIdDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .pathway(toValue(params))
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPathwayIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPathwayIdDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPathwayIdDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .pathway(toValue(params))
          .diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPathwayIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityPathwayIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPathwayIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .pathway(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPathwayIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPathwayIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPathwayIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .pathway(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPathwayIdPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/phenotypes', toValue(params), keyArgs] as const
}

export function getBioentityPathwayIdPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPathwayIdPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .pathway(toValue(params))
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPathwayIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.pathway>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPathwayIdPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPathwayIdPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .pathway(toValue(params))
          .phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdAnatomyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/anatomy', toValue(params), keyArgs] as const
}

export function getBioentityPhenotypeIdAnatomyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdAnatomyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .anatomy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdAnatomy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdAnatomyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPhenotypeIdAnatomyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .anatomy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/cases', toValue(params), keyArgs] as const
}

export function getBioentityPhenotypeIdCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPhenotypeIdCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .cases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/diseases', toValue(params), keyArgs] as const
}

export function getBioentityPhenotypeIdDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPhenotypeIdDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdGeneTaxidIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bioentity',
    '/bioentity/phenotype/{id}/gene/{taxid}/ids',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBioentityPhenotypeIdGeneTaxidIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdGeneTaxidIdsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .gene(toValue(params2))
        .ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdGeneTaxidIds<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdGeneTaxidIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBioentityPhenotypeIdGeneTaxidIdsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .gene(toValue(params2))
          .ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityPhenotypeIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPhenotypeIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdGenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/genotypes', toValue(params), keyArgs] as const
}

export function getBioentityPhenotypeIdGenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdGenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdGenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPhenotypeIdGenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .genotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdPathwaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/pathways', toValue(params), keyArgs] as const
}

export function getBioentityPhenotypeIdPathwaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdPathwaysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .pathways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdPathways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdPathwaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPhenotypeIdPathwaysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .pathways.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/publications', toValue(params), keyArgs] as const
}

export function getBioentityPhenotypeIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdPublicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdPublications<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPhenotypeIdPublicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPhenotypeIdVariantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/variants', toValue(params), keyArgs] as const
}

export function getBioentityPhenotypeIdVariantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPhenotypeIdVariantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .phenotype(toValue(params))
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPhenotypeIdVariants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.phenotype>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPhenotypeIdVariantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPhenotypeIdVariantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .phenotype(toValue(params))
          .variants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPublicationIdDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/diseases', toValue(params), keyArgs] as const
}

export function getBioentityPublicationIdDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPublicationIdDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .publication(toValue(params))
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPublicationIdDiseases<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPublicationIdDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPublicationIdDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .publication(toValue(params))
          .diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPublicationIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityPublicationIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPublicationIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .publication(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPublicationIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPublicationIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPublicationIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .publication(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPublicationIdGenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/genotypes', toValue(params), keyArgs] as const
}

export function getBioentityPublicationIdGenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPublicationIdGenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .publication(toValue(params))
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPublicationIdGenotypes<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPublicationIdGenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPublicationIdGenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .publication(toValue(params))
          .genotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPublicationIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/models', toValue(params), keyArgs] as const
}

export function getBioentityPublicationIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPublicationIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .publication(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPublicationIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPublicationIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPublicationIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .publication(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPublicationIdPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/phenotypes', toValue(params), keyArgs] as const
}

export function getBioentityPublicationIdPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPublicationIdPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .publication(toValue(params))
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPublicationIdPhenotypes<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPublicationIdPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPublicationIdPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .publication(toValue(params))
          .phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityPublicationIdVariantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/variants', toValue(params), keyArgs] as const
}

export function getBioentityPublicationIdVariantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityPublicationIdVariantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .publication(toValue(params))
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityPublicationIdVariants<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.publication>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityPublicationIdVariantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityPublicationIdVariantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .publication(toValue(params))
          .variants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentitySubstanceIdParticipantInQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bioentity',
    '/bioentity/substance/{id}/participant_in',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBioentitySubstanceIdParticipantInQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentitySubstanceIdParticipantInQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .substance(toValue(params))
        .participant_in.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitySubstanceIdParticipantIn<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitySubstanceIdParticipantInQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentitySubstanceIdParticipantInQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .substance(toValue(params))
          .participant_in.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentitySubstanceIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/substance/{id}/roles', toValue(params), keyArgs] as const
}

export function getBioentitySubstanceIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentitySubstanceIdRolesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .substance(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitySubstanceIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitySubstanceIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentitySubstanceIdRolesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .substance(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentitySubstanceIdTreatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/substance/{id}/treats', toValue(params), keyArgs] as const
}

export function getBioentitySubstanceIdTreatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentitySubstanceIdTreatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .substance(toValue(params))
        .treats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitySubstanceIdTreats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.substance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitySubstanceIdTreatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentitySubstanceIdTreatsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .substance(toValue(params))
          .treats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityVariantIdCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/cases', toValue(params), keyArgs] as const
}

export function getBioentityVariantIdCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityVariantIdCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .variant(toValue(params))
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityVariantIdCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityVariantIdCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityVariantIdCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .variant(toValue(params))
          .cases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityVariantIdDiseasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/diseases', toValue(params), keyArgs] as const
}

export function getBioentityVariantIdDiseasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityVariantIdDiseasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .variant(toValue(params))
        .diseases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityVariantIdDiseases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityVariantIdDiseasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityVariantIdDiseasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .variant(toValue(params))
          .diseases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityVariantIdGenesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/genes', toValue(params), keyArgs] as const
}

export function getBioentityVariantIdGenesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityVariantIdGenesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .variant(toValue(params))
        .genes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityVariantIdGenes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityVariantIdGenesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityVariantIdGenesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .variant(toValue(params))
          .genes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityVariantIdGenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/genotypes', toValue(params), keyArgs] as const
}

export function getBioentityVariantIdGenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityVariantIdGenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .variant(toValue(params))
        .genotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityVariantIdGenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityVariantIdGenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityVariantIdGenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .variant(toValue(params))
          .genotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityVariantIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/models', toValue(params), keyArgs] as const
}

export function getBioentityVariantIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityVariantIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .variant(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityVariantIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityVariantIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityVariantIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .variant(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityVariantIdPhenotypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/phenotypes', toValue(params), keyArgs] as const
}

export function getBioentityVariantIdPhenotypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityVariantIdPhenotypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .variant(toValue(params))
        .phenotypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityVariantIdPhenotypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityVariantIdPhenotypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityVariantIdPhenotypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .variant(toValue(params))
          .phenotypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityVariantIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/publications', toValue(params), keyArgs] as const
}

export function getBioentityVariantIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityVariantIdPublicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentity
        .variant(toValue(params))
        .publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityVariantIdPublications<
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
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity.variant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityVariantIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityVariantIdPublicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentity
          .variant(toValue(params))
          .publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/{id}', toValue(params), keyArgs] as const
}

export function getBioentityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bioentity(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bioentity(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityIdAssociationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/{id}/associations', toValue(params), keyArgs] as const
}

export function getBioentityIdAssociationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityIdAssociationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bioentity(toValue(params))
        .associations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityIdAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityIdAssociationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityIdAssociationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bioentity(toValue(params))
          .associations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentityTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bioentity',
    '/bioentity/{type}/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBioentityTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0],
) {
  return {
    queryKey: computed(() => getBioentityTypeIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bioentity(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBioentityTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bioentity>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bioentity>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentityTypeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBioentityTypeIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bioentity(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentitysetAssociationsQueryKey(
  options?: Parameters<typeof client.bioentityset.associations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/associations', keyArgs] as const
}

export function getBioentitysetAssociationsQueryOptions(
  options?: Parameters<typeof client.bioentityset.associations.get>[0],
) {
  return {
    queryKey: getBioentitysetAssociationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentityset.associations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitysetAssociations<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.associations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitysetAssociationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.associations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBioentitysetAssociationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentityset.associations.get({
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

export function getBioentitysetDescriptorCountsQueryKey(
  options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/descriptor/counts', keyArgs] as const
}

export function getBioentitysetDescriptorCountsQueryOptions(
  options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0],
) {
  return {
    queryKey: getBioentitysetDescriptorCountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentityset.descriptor.counts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitysetDescriptorCounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitysetDescriptorCountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBioentitysetDescriptorCountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentityset.descriptor.counts.get({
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

export function getBioentitysetGraphQueryKey(
  options?: Parameters<typeof client.bioentityset.graph.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/graph', keyArgs] as const
}

export function getBioentitysetGraphQueryOptions(
  options?: Parameters<typeof client.bioentityset.graph.get>[0],
) {
  return {
    queryKey: getBioentitysetGraphQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentityset.graph.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitysetGraph<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.graph.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.graph.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.graph.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.graph.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitysetGraphQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.graph.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBioentitysetGraphQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentityset.graph.get({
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

export function getBioentitysetHomologsIndexQueryKey(
  options?: Parameters<typeof client.bioentityset.homologs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/homologs/', keyArgs] as const
}

export function getBioentitysetHomologsIndexQueryOptions(
  options?: Parameters<typeof client.bioentityset.homologs.get>[0],
) {
  return {
    queryKey: getBioentitysetHomologsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentityset.homologs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitysetHomologsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.homologs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.homologs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.homologs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.homologs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitysetHomologsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.homologs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBioentitysetHomologsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentityset.homologs.get({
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

export function getBioentitysetOverrepresentationQueryKey(
  options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/overrepresentation', keyArgs] as const
}

export function getBioentitysetOverrepresentationQueryOptions(
  options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0],
) {
  return {
    queryKey: getBioentitysetOverrepresentationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentityset.overrepresentation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitysetOverrepresentation<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitysetOverrepresentationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBioentitysetOverrepresentationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentityset.overrepresentation.get({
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

export function getBioentitysetSlimmerAnatomyQueryKey(
  options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/anatomy', keyArgs] as const
}

export function getBioentitysetSlimmerAnatomyQueryOptions(
  options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0],
) {
  return {
    queryKey: getBioentitysetSlimmerAnatomyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentityset.slimmer.anatomy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitysetSlimmerAnatomy<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitysetSlimmerAnatomyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBioentitysetSlimmerAnatomyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentityset.slimmer.anatomy.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentitysetSlimmerFunctionQueryKey(
  options: Parameters<typeof client.bioentityset.slimmer.function.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/function', keyArgs] as const
}

export function getBioentitysetSlimmerFunctionQueryOptions(
  options: Parameters<typeof client.bioentityset.slimmer.function.get>[0],
) {
  return {
    queryKey: getBioentitysetSlimmerFunctionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentityset.slimmer.function.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitysetSlimmerFunction<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitysetSlimmerFunctionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bioentityset.slimmer.function.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBioentitysetSlimmerFunctionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentityset.slimmer.function.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBioentitysetSlimmerPhenotypeQueryKey(
  options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/phenotype', keyArgs] as const
}

export function getBioentitysetSlimmerPhenotypeQueryOptions(
  options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0],
) {
  return {
    queryKey: getBioentitysetSlimmerPhenotypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bioentityset.slimmer.phenotype.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBioentitysetSlimmerPhenotype<
  TData = Extract<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBioentitysetSlimmerPhenotypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBioentitysetSlimmerPhenotypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bioentityset.slimmer.phenotype.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCamActivityQueryKey(options?: Parameters<typeof client.cam.activity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/activity', keyArgs] as const
}

export function getCamActivityQueryOptions(
  options?: Parameters<typeof client.cam.activity.get>[0],
) {
  return {
    queryKey: getCamActivityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCamActivity<
  TData = Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
          ReturnType<typeof getCamActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCamActivityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam.activity.get({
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

export function getCamInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cam.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/instance/{id}', toValue(params), keyArgs] as const
}

export function getCamInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cam.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0],
) {
  return {
    queryKey: computed(() => getCamInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam
        .instance(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCamInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cam.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCamInstanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCamInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam
          .instance(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCamInstancesQueryKey() {
  return ['cam', '/cam/instances'] as const
}

export function getCamInstancesQueryOptions(
  options?: Parameters<typeof client.cam.instances.get>[0],
) {
  return {
    queryKey: getCamInstancesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCamInstances<
  TData = Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
          ReturnType<typeof getCamInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCamInstancesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam.instances.get({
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

export function getCamModelQueryKey() {
  return ['cam', '/cam/model'] as const
}

export function getCamModelQueryOptions(options?: Parameters<typeof client.cam.model.get>[0]) {
  return {
    queryKey: getCamModelQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam.model.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCamModel<
  TData = Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
          ReturnType<typeof getCamModelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCamModelQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam.model.get({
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

export function getCamModelContributorsQueryKey() {
  return ['cam', '/cam/model/contributors'] as const
}

export function getCamModelContributorsQueryOptions(
  options?: Parameters<typeof client.cam.model.contributors.get>[0],
) {
  return {
    queryKey: getCamModelContributorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam.model.contributors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCamModelContributors<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.contributors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.contributors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cam.model.contributors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cam.model.contributors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCamModelContributorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.contributors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCamModelContributorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam.model.contributors.get({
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

export function getCamModelPropertiesQueryKey(
  options?: Parameters<typeof client.cam.model.properties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/properties', keyArgs] as const
}

export function getCamModelPropertiesQueryOptions(
  options?: Parameters<typeof client.cam.model.properties.get>[0],
) {
  return {
    queryKey: getCamModelPropertiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam.model.properties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCamModelProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.properties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cam.model.properties.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cam.model.properties.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCamModelPropertiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCamModelPropertiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam.model.properties.get({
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

export function getCamModelPropertyValuesQueryKey(
  options?: Parameters<typeof client.cam.model.property_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/property_values', keyArgs] as const
}

export function getCamModelPropertyValuesQueryOptions(
  options?: Parameters<typeof client.cam.model.property_values.get>[0],
) {
  return {
    queryKey: getCamModelPropertyValuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam.model.property_values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCamModelPropertyValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.property_values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCamModelPropertyValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.property_values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCamModelPropertyValuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam.model.property_values.get({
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

export function getCamModelQueryQueryKey(
  options?: Parameters<typeof client.cam.model.query.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/query', keyArgs] as const
}

export function getCamModelQueryQueryOptions(
  options?: Parameters<typeof client.cam.model.query.get>[0],
) {
  return {
    queryKey: getCamModelQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam.model.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCamModelQuery<
  TData = Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
          ReturnType<typeof getCamModelQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.model.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCamModelQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam.model.query.get({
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

export function getCamModelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cam.model>[0]>,
) {
  return ['cam', '/cam/model/{id}', toValue(params)] as const
}

export function getCamModelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cam.model>[0]>,
  options?: Parameters<ReturnType<typeof client.cam.model>['get']>[0],
) {
  return {
    queryKey: computed(() => getCamModelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam
        .model(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCamModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cam.model>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCamModelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cam.model>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCamModelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam
          .model(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCamPhysicalInteractionQueryKey(
  options?: Parameters<typeof client.cam.physical_interaction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/physical_interaction', keyArgs] as const
}

export function getCamPhysicalInteractionQueryOptions(
  options?: Parameters<typeof client.cam.physical_interaction.get>[0],
) {
  return {
    queryKey: getCamPhysicalInteractionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cam.physical_interaction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCamPhysicalInteraction<
  TData = Extract<
    Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cam.physical_interaction.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCamPhysicalInteractionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cam.physical_interaction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCamPhysicalInteractionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cam.physical_interaction.get({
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

export function getEvidenceGraphIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.evidence.graph>[0]>,
) {
  return ['evidence', '/evidence/graph/{id}', toValue(params)] as const
}

export function getEvidenceGraphIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.evidence.graph>[0]>,
  options?: Parameters<ReturnType<typeof client.evidence.graph>['get']>[0],
) {
  return {
    queryKey: computed(() => getEvidenceGraphIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.evidence
        .graph(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEvidenceGraphId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.evidence.graph>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEvidenceGraphIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.evidence.graph>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEvidenceGraphIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.evidence
          .graph(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEvidenceGraphIdTableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.evidence.graph>[0]>,
  options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['evidence', '/evidence/graph/{id}/table', toValue(params), keyArgs] as const
}

export function getEvidenceGraphIdTableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.evidence.graph>[0]>,
  options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0],
) {
  return {
    queryKey: computed(() => getEvidenceGraphIdTableQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.evidence
        .graph(toValue(params))
        .table.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEvidenceGraphIdTable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.evidence.graph>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEvidenceGraphIdTableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEvidenceGraphIdTableQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.evidence
          .graph(toValue(params))
          .table.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenomeFeaturesWithinBuildReferenceBeginEndQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genome.features.within>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genome.features.within>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>[0]
  >,
) {
  return [
    'genome',
    '/genome/features/within/{build}/{reference}/{begin}/{end}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getGenomeFeaturesWithinBuildReferenceBeginEndQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genome.features.within>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genome.features.within>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGenomeFeaturesWithinBuildReferenceBeginEndQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genome.features
        .within(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGenomeFeaturesWithinBuildReferenceBeginEnd<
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
  params: MaybeRefOrGetter<Parameters<typeof client.genome.features.within>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.genome.features.within>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getGenomeFeaturesWithinBuildReferenceBeginEndQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGenomeFeaturesWithinBuildReferenceBeginEndQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genome.features
          .within(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGraphEdgesFromIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.graph.edges.from>[0]>,
  options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['graph', '/graph/edges/from/{id}', toValue(params), keyArgs] as const
}

export function getGraphEdgesFromIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.graph.edges.from>[0]>,
  options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0],
) {
  return {
    queryKey: computed(() => getGraphEdgesFromIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.graph.edges
        .from(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGraphEdgesFromId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.graph.edges.from>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGraphEdgesFromIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGraphEdgesFromIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.graph.edges
          .from(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGraphNodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.graph.node>[0]>,
) {
  return ['graph', '/graph/node/{id}', toValue(params)] as const
}

export function getGraphNodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.graph.node>[0]>,
  options?: Parameters<ReturnType<typeof client.graph.node>['get']>[0],
) {
  return {
    queryKey: computed(() => getGraphNodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.graph
        .node(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGraphNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.graph.node>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGraphNodeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.graph.node>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGraphNodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.graph
          .node(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIdentifierMapperSourceTargetIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.mapper>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identifier.mapper>>[0]>,
) {
  return [
    'identifier',
    '/identifier/mapper/{source}/{target}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIdentifierMapperSourceTargetIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.mapper>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identifier.mapper>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>[0],
) {
  return {
    queryKey: computed(() => getIdentifierMapperSourceTargetIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.identifier
        .mapper(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIdentifierMapperSourceTargetIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.mapper>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.identifier.mapper>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentifierMapperSourceTargetIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIdentifierMapperSourceTargetIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.identifier
          .mapper(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIdentifierPrefixesIndexQueryKey() {
  return ['identifier', '/identifier/prefixes/'] as const
}

export function getIdentifierPrefixesIndexQueryOptions(
  options?: Parameters<typeof client.identifier.prefixes.get>[0],
) {
  return {
    queryKey: getIdentifierPrefixesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.identifier.prefixes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIdentifierPrefixesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.identifier.prefixes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.identifier.prefixes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.identifier.prefixes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.identifier.prefixes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentifierPrefixesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.identifier.prefixes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIdentifierPrefixesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.identifier.prefixes.get({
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

export function getIdentifierPrefixesContractUriQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.prefixes.contract>[0]>,
) {
  return ['identifier', '/identifier/prefixes/contract/{uri}', toValue(params)] as const
}

export function getIdentifierPrefixesContractUriQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.prefixes.contract>[0]>,
  options?: Parameters<ReturnType<typeof client.identifier.prefixes.contract>['get']>[0],
) {
  return {
    queryKey: computed(() => getIdentifierPrefixesContractUriQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.identifier.prefixes
        .contract(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIdentifierPrefixesContractUri<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.prefixes.contract>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentifierPrefixesContractUriQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identifier.prefixes.contract>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIdentifierPrefixesContractUriQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.identifier.prefixes
          .contract(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIdentifierPrefixesExpandIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.prefixes.expand>[0]>,
) {
  return ['identifier', '/identifier/prefixes/expand/{id}', toValue(params)] as const
}

export function getIdentifierPrefixesExpandIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.prefixes.expand>[0]>,
  options?: Parameters<ReturnType<typeof client.identifier.prefixes.expand>['get']>[0],
) {
  return {
    queryKey: computed(() => getIdentifierPrefixesExpandIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.identifier.prefixes
        .expand(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIdentifierPrefixesExpandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.identifier.prefixes.expand>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIdentifierPrefixesExpandIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.identifier.prefixes.expand>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIdentifierPrefixesExpandIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.identifier.prefixes
          .expand(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndividualPedigreeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.individual.pedigree>[0]>,
) {
  return ['individual', '/individual/pedigree/{id}', toValue(params)] as const
}

export function getIndividualPedigreeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individual.pedigree>[0]>,
  options?: Parameters<ReturnType<typeof client.individual.pedigree>['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualPedigreeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.individual
        .pedigree(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndividualPedigreeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.individual.pedigree>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualPedigreeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individual.pedigree>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndividualPedigreeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.individual
          .pedigree(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndividualIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.individual>[0]>,
) {
  return ['individual', '/individual/{id}', toValue(params)] as const
}

export function getIndividualIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.individual>[0]>,
  options?: Parameters<ReturnType<typeof client.individual>['get']>[0],
) {
  return {
    queryKey: computed(() => getIndividualIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .individual(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndividualId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.individual>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndividualIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.individual>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndividualIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .individual(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMartCaseObjectCategoryTaxonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.case>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.case>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'mart',
    '/mart/case/{object_category}/{taxon}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMartCaseObjectCategoryTaxonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.case>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.case>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMartCaseObjectCategoryTaxonQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mart
        .case(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMartCaseObjectCategoryTaxon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.case>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.case>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMartCaseObjectCategoryTaxonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMartCaseObjectCategoryTaxonQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mart
          .case(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMartDiseaseObjectCategoryTaxonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.disease>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.disease>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'mart',
    '/mart/disease/{object_category}/{taxon}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMartDiseaseObjectCategoryTaxonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.disease>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.disease>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMartDiseaseObjectCategoryTaxonQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mart
        .disease(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMartDiseaseObjectCategoryTaxon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.disease>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.disease>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMartDiseaseObjectCategoryTaxonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMartDiseaseObjectCategoryTaxonQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mart
          .disease(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMartGeneObjectCategoryTaxonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.gene>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.gene>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'mart',
    '/mart/gene/{object_category}/{taxon}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMartGeneObjectCategoryTaxonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.gene>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.gene>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMartGeneObjectCategoryTaxonQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mart
        .gene(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMartGeneObjectCategoryTaxon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.gene>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.gene>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMartGeneObjectCategoryTaxonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMartGeneObjectCategoryTaxonQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mart
          .gene(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMartOrthologTaxon1Taxon2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.ortholog>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.ortholog>>[0]>,
) {
  return ['mart', '/mart/ortholog/{taxon1}/{taxon2}', toValue(params), toValue(params2)] as const
}

export function getMartOrthologTaxon1Taxon2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.ortholog>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.ortholog>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMartOrthologTaxon1Taxon2QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mart
        .ortholog(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMartOrthologTaxon1Taxon2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.ortholog>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.ortholog>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMartOrthologTaxon1Taxon2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMartOrthologTaxon1Taxon2QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mart
          .ortholog(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMartParalogTaxon1Taxon2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.paralog>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.paralog>>[0]>,
) {
  return ['mart', '/mart/paralog/{taxon1}/{taxon2}', toValue(params), toValue(params2)] as const
}

export function getMartParalogTaxon1Taxon2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.paralog>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.paralog>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMartParalogTaxon1Taxon2QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mart
        .paralog(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMartParalogTaxon1Taxon2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mart.paralog>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mart.paralog>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMartParalogTaxon1Taxon2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMartParalogTaxon1Taxon2QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mart
          .paralog(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMetadataDatasetsQueryKey() {
  return ['metadata', '/metadata/datasets'] as const
}

export function getMetadataDatasetsQueryOptions(
  options?: Parameters<typeof client.metadata.datasets.get>[0],
) {
  return {
    queryKey: getMetadataDatasetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetadataDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.datasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metadata.datasets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataDatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetadataDatasetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.datasets.get({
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

export function usePostMmeDisease<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.disease.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.disease.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.disease.post>[0]
            options?: Parameters<typeof client.mme.disease.post>[1]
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
  const mutationDefaults = getPostMmeDiseaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMmeFly<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.fly.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.fly.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.fly.post>[0]
            options?: Parameters<typeof client.mme.fly.post>[1]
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
  const mutationDefaults = getPostMmeFlyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMmeMouse<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.mouse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.mouse.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.mouse.post>[0]
            options?: Parameters<typeof client.mme.mouse.post>[1]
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
  const mutationDefaults = getPostMmeMouseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMmeNematode<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.nematode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.nematode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.nematode.post>[0]
            options?: Parameters<typeof client.mme.nematode.post>[1]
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
  const mutationDefaults = getPostMmeNematodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMmeZebrafish<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.zebrafish.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mme.zebrafish.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mme.zebrafish.post>[0]
            options?: Parameters<typeof client.mme.zebrafish.post>[1]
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
  const mutationDefaults = getPostMmeZebrafishMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNlpAnnotateIndexQueryKey(
  options?: Parameters<typeof client.nlp.annotate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nlp', '/nlp/annotate/', keyArgs] as const
}

export function getNlpAnnotateIndexQueryOptions(
  options?: Parameters<typeof client.nlp.annotate.get>[0],
) {
  return {
    queryKey: getNlpAnnotateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nlp.annotate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNlpAnnotateIndex<
  TData = Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
          ReturnType<typeof getNlpAnnotateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nlp.annotate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNlpAnnotateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nlp.annotate.get({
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

export function usePostNlpAnnotateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.nlp.annotate.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.nlp.annotate.post>[0]
            options?: Parameters<typeof client.nlp.annotate.post>[1]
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
  const mutationDefaults = getPostNlpAnnotateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNlpAnnotateEntitiesQueryKey(
  options?: Parameters<typeof client.nlp.annotate.entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nlp', '/nlp/annotate/entities', keyArgs] as const
}

export function getNlpAnnotateEntitiesQueryOptions(
  options?: Parameters<typeof client.nlp.annotate.entities.get>[0],
) {
  return {
    queryKey: getNlpAnnotateEntitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nlp.annotate.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNlpAnnotateEntities<
  TData = Extract<
    Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNlpAnnotateEntitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nlp.annotate.entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNlpAnnotateEntitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nlp.annotate.entities.get({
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

export function usePostNlpAnnotateEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNlpAnnotateEntitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOntolIdentifierIndexQueryKey(
  options: Parameters<typeof client.ontol.identifier.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontol', '/ontol/identifier/', keyArgs] as const
}

export function getOntolIdentifierIndexQueryOptions(
  options: Parameters<typeof client.ontol.identifier.get>[0],
) {
  return {
    queryKey: getOntolIdentifierIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontol.identifier.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOntolIdentifierIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
          ReturnType<typeof getOntolIdentifierIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ontol.identifier.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOntolIdentifierIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontol.identifier.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostOntolIdentifierIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOntolIdentifierIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontol.information_content>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontol.information_content>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ontol',
    '/ontol/information_content/{subject_category}/{object_category}/{subject_taxon}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontol.information_content>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontol.information_content>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontol
        .information_content(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon<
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
  params: MaybeRefOrGetter<Parameters<typeof client.ontol.information_content>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontol.information_content>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontol
          .information_content(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntolLabelerIndexQueryKey(
  options: Parameters<typeof client.ontol.labeler.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontol', '/ontol/labeler/', keyArgs] as const
}

export function getOntolLabelerIndexQueryOptions(
  options: Parameters<typeof client.ontol.labeler.get>[0],
) {
  return {
    queryKey: getOntolLabelerIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontol.labeler.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOntolLabelerIndex<
  TData = Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.labeler.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
          ReturnType<typeof getOntolLabelerIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ontol.labeler.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOntolLabelerIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontol.labeler.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntolSubgraphOntologyNodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontol.subgraph>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontol.subgraph>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ontol',
    '/ontol/subgraph/{ontology}/{node}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOntolSubgraphOntologyNodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontol.subgraph>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontol.subgraph>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0],
) {
  return {
    queryKey: computed(() => getOntolSubgraphOntologyNodeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontol
        .subgraph(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOntolSubgraphOntologyNode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ontol.subgraph>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontol.subgraph>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntolSubgraphOntologyNodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOntolSubgraphOntologyNodeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontol
          .subgraph(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.ontol.subgraph>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontol.subgraph>>[0]>,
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
      const { data, error } = await client.ontol
        .subgraph(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOntolSubgraphOntologyNode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ontol.subgraph>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontol.subgraph>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOntolSubgraphOntologyNodeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOntologySharedSubjectObjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.shared>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontology.shared>>[0]>,
) {
  return [
    'ontology',
    '/ontology/shared/{subject}/{object}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOntologySharedSubjectObjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.shared>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontology.shared>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologySharedSubjectObjectQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .shared(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOntologySharedSubjectObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.shared>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ontology.shared>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntologySharedSubjectObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOntologySharedSubjectObjectQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontology
          .shared(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntologySubsetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.subset>[0]>,
) {
  return ['ontology', '/ontology/subset/{id}', toValue(params)] as const
}

export function getOntologySubsetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.subset>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.subset>['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologySubsetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .subset(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOntologySubsetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.subset>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntologySubsetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.subset>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOntologySubsetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontology
          .subset(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntologyTermIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
) {
  return ['ontology', '/ontology/term/{id}', toValue(params)] as const
}

export function getOntologyTermIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologyTermIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .term(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOntologyTermId<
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
          ReturnType<typeof getOntologyTermIdQueryKey>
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
      queryKey: computed(() => getOntologyTermIdQueryKey(params)),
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

export function getOntologyTermIdGraphQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontology', '/ontology/term/{id}/graph', toValue(params), keyArgs] as const
}

export function getOntologyTermIdGraphQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologyTermIdGraphQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .term(toValue(params))
        .graph.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOntologyTermIdGraph<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntologyTermIdGraphQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOntologyTermIdGraphQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontology
          .term(toValue(params))
          .graph.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntologyTermIdSubgraphQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontology', '/ontology/term/{id}/subgraph', toValue(params), keyArgs] as const
}

export function getOntologyTermIdSubgraphQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologyTermIdSubgraphQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .term(toValue(params))
        .subgraph.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOntologyTermIdSubgraph<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntologyTermIdSubgraphQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOntologyTermIdSubgraphQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontology
          .term(toValue(params))
          .subgraph.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOntologyTermIdSubsetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
) {
  return ['ontology', '/ontology/term/{id}/subsets', toValue(params)] as const
}

export function getOntologyTermIdSubsetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: Parameters<ReturnType<typeof client.ontology.term>['subsets']['get']>[0],
) {
  return {
    queryKey: computed(() => getOntologyTermIdSubsetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ontology
        .term(toValue(params))
        .subsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOntologyTermIdSubsets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ontology.term>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOntologyTermIdSubsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ontology.term>['subsets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOntologyTermIdSubsetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ontology
          .term(toValue(params))
          .subsets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOwlOntologyDlqueryQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owl.ontology.dlquery>[0]>,
) {
  return ['owl', '/owl/ontology/dlquery/{query}', toValue(params)] as const
}

export function getOwlOntologyDlqueryQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owl.ontology.dlquery>[0]>,
  options?: Parameters<ReturnType<typeof client.owl.ontology.dlquery>['get']>[0],
) {
  return {
    queryKey: computed(() => getOwlOntologyDlqueryQueryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.owl.ontology
        .dlquery(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwlOntologyDlqueryQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owl.ontology.dlquery>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOwlOntologyDlqueryQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owl.ontology.dlquery>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOwlOntologyDlqueryQueryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.owl.ontology
          .dlquery(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOwlOntologySparqlQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owl.ontology.sparql>[0]>,
) {
  return ['owl', '/owl/ontology/sparql/{query}', toValue(params)] as const
}

export function getOwlOntologySparqlQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owl.ontology.sparql>[0]>,
  options?: Parameters<ReturnType<typeof client.owl.ontology.sparql>['get']>[0],
) {
  return {
    queryKey: computed(() => getOwlOntologySparqlQueryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.owl.ontology
        .sparql(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwlOntologySparqlQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owl.ontology.sparql>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOwlOntologySparqlQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.owl.ontology.sparql>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOwlOntologySparqlQueryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.owl.ontology
          .sparql(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPairSimJaccardId1Id2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pair.sim.jaccard>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'pair',
    '/pair/sim/jaccard/{id1}/{id2}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getPairSimJaccardId1Id2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pair.sim.jaccard>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0],
) {
  return {
    queryKey: computed(() => getPairSimJaccardId1Id2QueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pair.sim
        .jaccard(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePairSimJaccardId1Id2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pair.sim.jaccard>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPairSimJaccardId1Id2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPairSimJaccardId1Id2QueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pair.sim
          .jaccard(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRelationUsageIndexQueryKey(
  options?: Parameters<typeof client.relation.usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/', keyArgs] as const
}

export function getRelationUsageIndexQueryOptions(
  options?: Parameters<typeof client.relation.usage.get>[0],
) {
  return {
    queryKey: getRelationUsageIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.relation.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRelationUsageIndex<
  TData = Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
          ReturnType<typeof getRelationUsageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.relation.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRelationUsageIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.relation.usage.get({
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

export function getRelationUsageBetweenSubjectCategoryObjectCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.relation.usage.between>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.relation.usage.between>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'relation',
    '/relation/usage/between/{subject_category}/{object_category}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRelationUsageBetweenSubjectCategoryObjectCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.relation.usage.between>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.relation.usage.between>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRelationUsageBetweenSubjectCategoryObjectCategoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.relation.usage
        .between(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRelationUsageBetweenSubjectCategoryObjectCategory<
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
  params: MaybeRefOrGetter<Parameters<typeof client.relation.usage.between>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.relation.usage.between>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRelationUsageBetweenSubjectCategoryObjectCategoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRelationUsageBetweenSubjectCategoryObjectCategoryQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.relation.usage
          .between(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRelationUsagePivotQueryKey(
  options?: Parameters<typeof client.relation.usage.pivot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/pivot', keyArgs] as const
}

export function getRelationUsagePivotQueryOptions(
  options?: Parameters<typeof client.relation.usage.pivot.get>[0],
) {
  return {
    queryKey: getRelationUsagePivotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.relation.usage.pivot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRelationUsagePivot<
  TData = Extract<
    Awaited<ReturnType<typeof client.relation.usage.pivot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.relation.usage.pivot.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.relation.usage.pivot.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRelationUsagePivotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.relation.usage.pivot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRelationUsagePivotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.relation.usage.pivot.get({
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

export function getRelationUsagePivotLabelQueryKey(
  options?: Parameters<typeof client.relation.usage.pivot.label.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/pivot/label', keyArgs] as const
}

export function getRelationUsagePivotLabelQueryOptions(
  options?: Parameters<typeof client.relation.usage.pivot.label.get>[0],
) {
  return {
    queryKey: getRelationUsagePivotLabelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.relation.usage.pivot.label.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRelationUsagePivotLabel<
  TData = Extract<
    Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRelationUsagePivotLabelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.relation.usage.pivot.label.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRelationUsagePivotLabelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.relation.usage.pivot.label.get({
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

export function getSearchEntityAutocompleteTermQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.search.entity.autocomplete>[0]>,
  options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/autocomplete/{term}', toValue(params), keyArgs] as const
}

export function getSearchEntityAutocompleteTermQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search.entity.autocomplete>[0]>,
  options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchEntityAutocompleteTermQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.entity
        .autocomplete(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchEntityAutocompleteTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search.entity.autocomplete>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchEntityAutocompleteTermQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchEntityAutocompleteTermQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.entity
          .autocomplete(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchEntityHpoPlTermQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.search.entity)['hpo-pl']>[0]>,
  options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/hpo-pl/{term}', toValue(params), keyArgs] as const
}

export function getSearchEntityHpoPlTermQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.search.entity)['hpo-pl']>[0]>,
  options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchEntityHpoPlTermQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.entity['hpo-pl'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchEntityHpoPlTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.search.entity)['hpo-pl']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchEntityHpoPlTermQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchEntityHpoPlTermQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.entity['hpo-pl'](toValue(params)).get({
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

export function getSearchEntityTermQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.search.entity>[0]>,
  options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/{term}', toValue(params), keyArgs] as const
}

export function getSearchEntityTermQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search.entity>[0]>,
  options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchEntityTermQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search
        .entity(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchEntityTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search.entity>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchEntityTermQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchEntityTermQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search
          .entity(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSimCompareQueryKey(options?: Parameters<typeof client.sim.compare.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/compare', keyArgs] as const
}

export function getSimCompareQueryOptions(options?: Parameters<typeof client.sim.compare.get>[0]) {
  return {
    queryKey: getSimCompareQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sim.compare.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimCompare<
  TData = Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
          ReturnType<typeof getSimCompareQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim.compare.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimCompareQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sim.compare.get({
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

export function usePostSimCompare<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sim.compare.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sim.compare.post>[0]
            options?: Parameters<typeof client.sim.compare.post>[1]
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
  const mutationDefaults = getPostSimCompareMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimScoreQueryKey(options?: Parameters<typeof client.sim.score.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/score', keyArgs] as const
}

export function getSimScoreQueryOptions(options?: Parameters<typeof client.sim.score.get>[0]) {
  return {
    queryKey: getSimScoreQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sim.score.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimScore<
  TData = Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
          ReturnType<typeof getSimScoreQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim.score.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimScoreQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sim.score.get({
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

export function usePostSimScore<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sim.score.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sim.score.post>[0]
            options?: Parameters<typeof client.sim.score.post>[1]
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
  const mutationDefaults = getPostSimScoreMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimSearchQueryKey(options?: Parameters<typeof client.sim.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/search', keyArgs] as const
}

export function getSimSearchQueryOptions(options?: Parameters<typeof client.sim.search.get>[0]) {
  return {
    queryKey: getSimSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sim.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSimSearch<
  TData = Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sim.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSimSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sim.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sim.search.get({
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

export function getVariationSetIndexQueryKey(
  options?: Parameters<typeof client.variation.set.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['variation', '/variation/set/', keyArgs] as const
}

export function getVariationSetIndexQueryOptions(
  options?: Parameters<typeof client.variation.set.get>[0],
) {
  return {
    queryKey: getVariationSetIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.variation.set.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVariationSetIndex<
  TData = Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
          ReturnType<typeof getVariationSetIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variation.set.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVariationSetIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.variation.set.get({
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

export function usePostVariationSetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.variation.set.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.variation.set.post>[0]
            options?: Parameters<typeof client.variation.set.post>[1]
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
  const mutationDefaults = getPostVariationSetIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVariationSetAnalyzeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set.analyze>[0]>,
) {
  return ['variation', '/variation/set/analyze/{id}', toValue(params)] as const
}

export function getVariationSetAnalyzeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set.analyze>[0]>,
  options?: Parameters<ReturnType<typeof client.variation.set.analyze>['get']>[0],
) {
  return {
    queryKey: computed(() => getVariationSetAnalyzeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.variation.set
        .analyze(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVariationSetAnalyzeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set.analyze>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVariationSetAnalyzeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variation.set.analyze>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVariationSetAnalyzeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.variation.set
          .analyze(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVariationSetArchiveYearMonthDayQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set.archive>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.variation.set.archive>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'variation',
    '/variation/set/archive/{year}/{month}/{day}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getVariationSetArchiveYearMonthDayQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set.archive>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.variation.set.archive>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVariationSetArchiveYearMonthDayQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.variation.set
        .archive(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVariationSetArchiveYearMonthDay<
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
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set.archive>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.variation.set.archive>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVariationSetArchiveYearMonthDayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVariationSetArchiveYearMonthDayQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.variation.set
          .archive(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVariationSetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set>[0]>,
) {
  return ['variation', '/variation/set/{id}', toValue(params)] as const
}

export function getVariationSetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set>[0]>,
  options?: Parameters<ReturnType<typeof client.variation.set>['get']>[0],
) {
  return {
    queryKey: computed(() => getVariationSetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.variation
        .set(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVariationSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVariationSetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variation.set>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVariationSetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.variation
          .set(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.variation.set>[0]>) {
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
      const { data, error } = await client.variation.set(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVariationSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVariationSetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.variation.set>[0]>) {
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
      const { data, error } = await client.variation.set(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVariationSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.variation.set>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVariationSetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
