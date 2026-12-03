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

export function getPlatformKey() {
  return ['platform'] as const
}

export function getPlatformDocsQueryKey() {
  return ['platform', '/platform/docs'] as const
}

export function getPlatformDocsQueryOptions(
  options?: Parameters<typeof client.platform.docs.get>[0],
) {
  return {
    queryKey: getPlatformDocsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.docs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformDocs<
  TData = Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.docs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
          ReturnType<typeof getPlatformDocsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.docs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformDocsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.docs.get({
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

export function getPlatformDocsSwaggerUiQueryKey() {
  return ['platform', '/platform/docs/swagger-ui'] as const
}

export function getPlatformDocsSwaggerUiQueryOptions(
  options?: Parameters<(typeof client.platform.docs)['swagger-ui']['get']>[0],
) {
  return {
    queryKey: getPlatformDocsSwaggerUiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.docs['swagger-ui'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformDocsSwaggerUi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformDocsSwaggerUiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.platform.docs)['swagger-ui']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformDocsSwaggerUiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.docs['swagger-ui'].get({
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

export function getPlatformPrivateAutocompleteQueryKey(
  options: Parameters<typeof client.platform.private.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/private/autocomplete', keyArgs] as const
}

export function getPlatformPrivateAutocompleteQueryOptions(
  options: Parameters<typeof client.platform.private.autocomplete.get>[0],
) {
  return {
    queryKey: getPlatformPrivateAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private.autocomplete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateAutocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.private.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPrivateAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private.autocomplete.get({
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

export function getPostPlatformPrivateBesthitsearchMutationKey() {
  return ['platform', '/platform/private/besthitsearch', 'POST'] as const
}

export function getPostPlatformPrivateBesthitsearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.besthitsearch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.besthitsearch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.private.besthitsearch.post>[0]
      options?: Parameters<typeof client.platform.private.besthitsearch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPrivateBesthitsearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.private.besthitsearch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPrivateBesthitsearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.besthitsearch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.besthitsearch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.private.besthitsearch.post>[0]
            options?: Parameters<typeof client.platform.private.besthitsearch.post>[1]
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
  const mutationDefaults = getPostPlatformPrivateBesthitsearchMutationOptions<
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

export function getPostPlatformPrivateDiseaseMutationKey() {
  return ['platform', '/platform/private/disease', 'POST'] as const
}

export function getPostPlatformPrivateDiseaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.private.disease.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.disease.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.private.disease.post>[0]
      options?: Parameters<typeof client.platform.private.disease.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPrivateDiseaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.private.disease.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPrivateDisease<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.private.disease.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.disease.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.private.disease.post>[0]
            options?: Parameters<typeof client.platform.private.disease.post>[1]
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
  const mutationDefaults = getPostPlatformPrivateDiseaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlatformPrivateDiseaseDiseaseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.disease>[0]>,
) {
  return ['platform', '/platform/private/disease/{disease}', toValue(params)] as const
}

export function getPlatformPrivateDiseaseDiseaseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.platform.private.disease>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformPrivateDiseaseDiseaseQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private
        .disease(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateDiseaseDisease<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateDiseaseDiseaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.disease>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformPrivateDiseaseDiseaseQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private
          .disease(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlatformPrivateDrugDRUGIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.drug>[0]>,
  options: Parameters<ReturnType<typeof client.platform.private.drug>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/private/drug/{DRUG_ID}', toValue(params), keyArgs] as const
}

export function getPlatformPrivateDrugDRUGIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.drug>[0]>,
  options: Parameters<ReturnType<typeof client.platform.private.drug>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformPrivateDrugDRUGIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private
        .drug(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateDrugDRUGID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.drug>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateDrugDRUGIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.platform.private.drug>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformPrivateDrugDRUGIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private
          .drug(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlatformPrivateEcoECOIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.eco>[0]>,
) {
  return ['platform', '/platform/private/eco/{ECO_ID}', toValue(params)] as const
}

export function getPlatformPrivateEcoECOIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.eco>[0]>,
  options?: Parameters<ReturnType<typeof client.platform.private.eco>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformPrivateEcoECOIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private
        .eco(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateEcoECOID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.eco>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateEcoECOIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.eco>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformPrivateEcoECOIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private
          .eco(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPlatformPrivateEnrichmentTargetsMutationKey() {
  return ['platform', '/platform/private/enrichment/targets', 'POST'] as const
}

export function getPostPlatformPrivateEnrichmentTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.enrichment.targets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.enrichment.targets.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.private.enrichment.targets.post>[0]
      options?: Parameters<typeof client.platform.private.enrichment.targets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPrivateEnrichmentTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.private.enrichment.targets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPrivateEnrichmentTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.enrichment.targets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.enrichment.targets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.private.enrichment.targets.post>[0]
            options?: Parameters<typeof client.platform.private.enrichment.targets.post>[1]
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
  const mutationDefaults = getPostPlatformPrivateEnrichmentTargetsMutationOptions<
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

export function getPlatformPrivateQuicksearchQueryKey(
  options: Parameters<typeof client.platform.private.quicksearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/private/quicksearch', keyArgs] as const
}

export function getPlatformPrivateQuicksearchQueryOptions(
  options: Parameters<typeof client.platform.private.quicksearch.get>[0],
) {
  return {
    queryKey: getPlatformPrivateQuicksearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private.quicksearch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateQuicksearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateQuicksearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.private.quicksearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPrivateQuicksearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private.quicksearch.get({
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

export function getPostPlatformPrivateRelationMutationKey() {
  return ['platform', '/platform/private/relation', 'POST'] as const
}

export function getPostPlatformPrivateRelationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.relation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.relation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.private.relation.post>[0]
      options?: Parameters<typeof client.platform.private.relation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPrivateRelationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.private.relation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPrivateRelation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.relation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.relation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.private.relation.post>[0]
            options?: Parameters<typeof client.platform.private.relation.post>[1]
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
  const mutationDefaults = getPostPlatformPrivateRelationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlatformPrivateRelationDiseaseDiseaseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.relation.disease>[0]>,
) {
  return ['platform', '/platform/private/relation/disease/{disease}', toValue(params)] as const
}

export function getPlatformPrivateRelationDiseaseDiseaseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.relation.disease>[0]>,
  options?: Parameters<ReturnType<typeof client.platform.private.relation.disease>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformPrivateRelationDiseaseDiseaseQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private.relation
        .disease(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateRelationDiseaseDisease<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.disease>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.private.relation.disease>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.relation.disease>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.disease>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.disease>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateRelationDiseaseDiseaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.relation.disease>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformPrivateRelationDiseaseDiseaseQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private.relation
          .disease(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlatformPrivateRelationTargetTargetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.relation.target>[0]>,
) {
  return ['platform', '/platform/private/relation/target/{target}', toValue(params)] as const
}

export function getPlatformPrivateRelationTargetTargetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.relation.target>[0]>,
  options?: Parameters<ReturnType<typeof client.platform.private.relation.target>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformPrivateRelationTargetTargetQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private.relation
        .target(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateRelationTargetTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.relation.target>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateRelationTargetTargetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.relation.target>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformPrivateRelationTargetTargetQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private.relation
          .target(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPlatformPrivateTargetMutationKey() {
  return ['platform', '/platform/private/target', 'POST'] as const
}

export function getPostPlatformPrivateTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.private.target.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.target.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.private.target.post>[0]
      options?: Parameters<typeof client.platform.private.target.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPrivateTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.private.target.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPrivateTarget<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.private.target.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.target.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.private.target.post>[0]
            options?: Parameters<typeof client.platform.private.target.post>[1]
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
  const mutationDefaults = getPostPlatformPrivateTargetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlatformPrivateTargetExpressionQueryKey(
  options: Parameters<typeof client.platform.private.target.expression.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/private/target/expression', keyArgs] as const
}

export function getPlatformPrivateTargetExpressionQueryOptions(
  options: Parameters<typeof client.platform.private.target.expression.get>[0],
) {
  return {
    queryKey: getPlatformPrivateTargetExpressionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private.target.expression.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateTargetExpression<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.target.expression.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.target.expression.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.target.expression.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.private.target.expression.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateTargetExpressionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.private.target.expression.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPrivateTargetExpressionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private.target.expression.get({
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

export function getPostPlatformPrivateTargetExpressionMutationKey() {
  return ['platform', '/platform/private/target/expression', 'POST'] as const
}

export function getPostPlatformPrivateTargetExpressionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.target.expression.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.target.expression.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.private.target.expression.post>[0]
      options?: Parameters<typeof client.platform.private.target.expression.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPrivateTargetExpressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.private.target.expression.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPrivateTargetExpression<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.target.expression.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.private.target.expression.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.private.target.expression.post>[0]
            options?: Parameters<typeof client.platform.private.target.expression.post>[1]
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
  const mutationDefaults = getPostPlatformPrivateTargetExpressionMutationOptions<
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

export function getPlatformPrivateTargetTargetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.target>[0]>,
) {
  return ['platform', '/platform/private/target/{target}', toValue(params)] as const
}

export function getPlatformPrivateTargetTargetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.target>[0]>,
  options?: Parameters<ReturnType<typeof client.platform.private.target>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformPrivateTargetTargetQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.private
        .target(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPrivateTargetTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platform.private.target>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPrivateTargetTargetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.target>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformPrivateTargetTargetQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.private
          .target(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlatformPublicAssociationQueryKey(
  options: Parameters<typeof client.platform.public.association.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/public/association', keyArgs] as const
}

export function getPlatformPublicAssociationQueryOptions(
  options: Parameters<typeof client.platform.public.association.get>[0],
) {
  return {
    queryKey: getPlatformPublicAssociationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.association.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicAssociation<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.association.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.association.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.association.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicAssociationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.association.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicAssociationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.association.get({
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

export function getPlatformPublicAssociationFilterQueryKey(
  options?: Parameters<typeof client.platform.public.association.filter.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/public/association/filter', keyArgs] as const
}

export function getPlatformPublicAssociationFilterQueryOptions(
  options?: Parameters<typeof client.platform.public.association.filter.get>[0],
) {
  return {
    queryKey: getPlatformPublicAssociationFilterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.association.filter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicAssociationFilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.association.filter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.filter.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.association.filter.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.association.filter.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicAssociationFilterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.association.filter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicAssociationFilterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.association.filter.get({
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

export function getPostPlatformPublicAssociationFilterMutationKey() {
  return ['platform', '/platform/public/association/filter', 'POST'] as const
}

export function getPostPlatformPublicAssociationFilterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.filter.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.association.filter.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.public.association.filter.post>[0]
      options?: Parameters<typeof client.platform.public.association.filter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPublicAssociationFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.public.association.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPublicAssociationFilter<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.filter.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.association.filter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.public.association.filter.post>[0]
            options?: Parameters<typeof client.platform.public.association.filter.post>[1]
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
  const mutationDefaults = getPostPlatformPublicAssociationFilterMutationOptions<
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

export function getPlatformPublicEvidenceQueryKey(
  options: Parameters<typeof client.platform.public.evidence.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/public/evidence', keyArgs] as const
}

export function getPlatformPublicEvidenceQueryOptions(
  options: Parameters<typeof client.platform.public.evidence.get>[0],
) {
  return {
    queryKey: getPlatformPublicEvidenceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.evidence.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicEvidence<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.evidence.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicEvidenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.evidence.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicEvidenceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.evidence.get({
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

export function getPostPlatformPublicEvidenceMutationKey() {
  return ['platform', '/platform/public/evidence', 'POST'] as const
}

export function getPostPlatformPublicEvidenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.evidence.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.evidence.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.public.evidence.post>[0]
      options?: Parameters<typeof client.platform.public.evidence.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPublicEvidenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.public.evidence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPublicEvidence<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.evidence.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.evidence.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.public.evidence.post>[0]
            options?: Parameters<typeof client.platform.public.evidence.post>[1]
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
  const mutationDefaults = getPostPlatformPublicEvidenceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlatformPublicEvidenceFilterQueryKey(
  options?: Parameters<typeof client.platform.public.evidence.filter.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/public/evidence/filter', keyArgs] as const
}

export function getPlatformPublicEvidenceFilterQueryOptions(
  options?: Parameters<typeof client.platform.public.evidence.filter.get>[0],
) {
  return {
    queryKey: getPlatformPublicEvidenceFilterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.evidence.filter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicEvidenceFilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicEvidenceFilterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.evidence.filter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicEvidenceFilterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.evidence.filter.get({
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

export function getPostPlatformPublicEvidenceFilterMutationKey() {
  return ['platform', '/platform/public/evidence/filter', 'POST'] as const
}

export function getPostPlatformPublicEvidenceFilterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.evidence.filter.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.public.evidence.filter.post>[0]
      options?: Parameters<typeof client.platform.public.evidence.filter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformPublicEvidenceFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.public.evidence.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformPublicEvidenceFilter<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.evidence.filter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.platform.public.evidence.filter.post>[0]
            options?: Parameters<typeof client.platform.public.evidence.filter.post>[1]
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
  const mutationDefaults = getPostPlatformPublicEvidenceFilterMutationOptions<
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

export function getPlatformPublicSearchQueryKey(
  options: Parameters<typeof client.platform.public.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/public/search', keyArgs] as const
}

export function getPlatformPublicSearchQueryOptions(
  options: Parameters<typeof client.platform.public.search.get>[0],
) {
  return {
    queryKey: getPlatformPublicSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.search.get({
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

export function getPlatformPublicUtilsMetricsQueryKey() {
  return ['platform', '/platform/public/utils/metrics'] as const
}

export function getPlatformPublicUtilsMetricsQueryOptions(
  options?: Parameters<typeof client.platform.public.utils.metrics.get>[0],
) {
  return {
    queryKey: getPlatformPublicUtilsMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.utils.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicUtilsMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicUtilsMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicUtilsMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.utils.metrics.get({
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

export function getPlatformPublicUtilsPingQueryKey() {
  return ['platform', '/platform/public/utils/ping'] as const
}

export function getPlatformPublicUtilsPingQueryOptions(
  options?: Parameters<typeof client.platform.public.utils.ping.get>[0],
) {
  return {
    queryKey: getPlatformPublicUtilsPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.utils.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicUtilsPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicUtilsPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicUtilsPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.utils.ping.get({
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

export function getPlatformPublicUtilsStatsQueryKey() {
  return ['platform', '/platform/public/utils/stats'] as const
}

export function getPlatformPublicUtilsStatsQueryOptions(
  options?: Parameters<typeof client.platform.public.utils.stats.get>[0],
) {
  return {
    queryKey: getPlatformPublicUtilsStatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.utils.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicUtilsStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicUtilsStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicUtilsStatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.utils.stats.get({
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

export function getPlatformPublicUtilsTherapeuticareasQueryKey() {
  return ['platform', '/platform/public/utils/therapeuticareas'] as const
}

export function getPlatformPublicUtilsTherapeuticareasQueryOptions(
  options?: Parameters<typeof client.platform.public.utils.therapeuticareas.get>[0],
) {
  return {
    queryKey: getPlatformPublicUtilsTherapeuticareasQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.utils.therapeuticareas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicUtilsTherapeuticareas<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicUtilsTherapeuticareasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.therapeuticareas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicUtilsTherapeuticareasQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.utils.therapeuticareas.get({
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

export function getPlatformPublicUtilsVersionQueryKey() {
  return ['platform', '/platform/public/utils/version'] as const
}

export function getPlatformPublicUtilsVersionQueryOptions(
  options?: Parameters<typeof client.platform.public.utils.version.get>[0],
) {
  return {
    queryKey: getPlatformPublicUtilsVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.public.utils.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPublicUtilsVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.version.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.platform.public.utils.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPublicUtilsVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformPublicUtilsVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.public.utils.version.get({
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

export function getPlatformSwaggerQueryKey() {
  return ['platform', '/platform/swagger'] as const
}

export function getPlatformSwaggerQueryOptions(
  options?: Parameters<typeof client.platform.swagger.get>[0],
) {
  return {
    queryKey: getPlatformSwaggerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.swagger.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformSwagger<
  TData = Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.swagger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
          ReturnType<typeof getPlatformSwaggerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.swagger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformSwaggerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.swagger.get({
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
