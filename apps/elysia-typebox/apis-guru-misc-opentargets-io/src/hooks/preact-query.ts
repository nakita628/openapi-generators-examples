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

export function getPlatformKey() {
  return ['platform'] as const
}

export function getPlatformDocsQueryKey() {
  return ['platform', '/platform/docs'] as const
}

export function getPlatformDocsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.docs.get>>['error'], null>,
>(options?: Parameters<typeof client.platform.docs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformDocsQueryKey>
  >({
    queryKey: getPlatformDocsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.docs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformDocs<
  TData = Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.docs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.docs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformDocsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformDocs<
  TData = Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.docs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.docs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformDocsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformDocsSwaggerUiQueryKey() {
  return ['platform', '/platform/docs/swagger-ui'] as const
}

export function getPlatformDocsSwaggerUiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.platform.docs)['swagger-ui']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformDocsSwaggerUiQueryKey>
  >({
    queryKey: getPlatformDocsSwaggerUiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.docs['swagger-ui'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformDocsSwaggerUiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.platform.docs)['swagger-ui']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformDocsSwaggerUiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformDocsSwaggerUi<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformDocsSwaggerUiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.platform.docs)['swagger-ui']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformDocsSwaggerUiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformPrivateAutocompleteQueryKey(
  options: Parameters<typeof client.platform.private.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/private/autocomplete', keyArgs] as const
}

export function getPlatformPrivateAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.platform.private.autocomplete.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateAutocompleteQueryKey>
  >({
    queryKey: getPlatformPrivateAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private.autocomplete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateAutocompleteQueryKey>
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
      ...getPlatformPrivateAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPrivateAutocomplete<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.private.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPlatformPrivateAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.platform.private.disease>[0],
) {
  return ['platform', '/platform/private/disease/{disease}', params] as const
}

export function getPlatformPrivateDiseaseDiseaseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.disease>[0],
  options?: Parameters<ReturnType<typeof client.platform.private.disease>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateDiseaseDiseaseQueryKey>
  >({
    queryKey: getPlatformPrivateDiseaseDiseaseQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private
        .disease(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.platform.private.disease>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateDiseaseDiseaseQueryKey>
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
      ...getPlatformPrivateDiseaseDiseaseQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPrivateDiseaseDisease<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.disease>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateDiseaseDiseaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.disease>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformPrivateDiseaseDiseaseQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPlatformPrivateDrugDRUGIDQueryKey(
  params: Parameters<typeof client.platform.private.drug>[0],
  options: Parameters<ReturnType<typeof client.platform.private.drug>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/private/drug/{DRUG_ID}', params, keyArgs] as const
}

export function getPlatformPrivateDrugDRUGIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.drug>[0],
  options: Parameters<ReturnType<typeof client.platform.private.drug>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateDrugDRUGIDQueryKey>
  >({
    queryKey: getPlatformPrivateDrugDRUGIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private
        .drug(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.platform.private.drug>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateDrugDRUGIDQueryKey>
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
      ...getPlatformPrivateDrugDRUGIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPrivateDrugDRUGID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.drug>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateDrugDRUGIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.platform.private.drug>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPlatformPrivateDrugDRUGIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPlatformPrivateEcoECOIDQueryKey(
  params: Parameters<typeof client.platform.private.eco>[0],
) {
  return ['platform', '/platform/private/eco/{ECO_ID}', params] as const
}

export function getPlatformPrivateEcoECOIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.eco>[0],
  options?: Parameters<ReturnType<typeof client.platform.private.eco>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateEcoECOIDQueryKey>
  >({
    queryKey: getPlatformPrivateEcoECOIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private
        .eco(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.platform.private.eco>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateEcoECOIDQueryKey>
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
      ...getPlatformPrivateEcoECOIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPrivateEcoECOID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.eco>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateEcoECOIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.eco>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformPrivateEcoECOIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getPlatformPrivateQuicksearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.platform.private.quicksearch.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateQuicksearchQueryKey>
  >({
    queryKey: getPlatformPrivateQuicksearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private.quicksearch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateQuicksearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.private.quicksearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlatformPrivateQuicksearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformPrivateQuicksearch<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateQuicksearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.private.quicksearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlatformPrivateQuicksearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.platform.private.relation.disease>[0],
) {
  return ['platform', '/platform/private/relation/disease/{disease}', params] as const
}

export function getPlatformPrivateRelationDiseaseDiseaseQueryOptions<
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
  params: Parameters<typeof client.platform.private.relation.disease>[0],
  options?: Parameters<ReturnType<typeof client.platform.private.relation.disease>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.disease>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateRelationDiseaseDiseaseQueryKey>
  >({
    queryKey: getPlatformPrivateRelationDiseaseDiseaseQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private.relation
        .disease(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.platform.private.relation.disease>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.disease>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateRelationDiseaseDiseaseQueryKey>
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
      ...getPlatformPrivateRelationDiseaseDiseaseQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPrivateRelationDiseaseDisease<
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
  params: Parameters<typeof client.platform.private.relation.disease>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.disease>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateRelationDiseaseDiseaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.relation.disease>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformPrivateRelationDiseaseDiseaseQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPlatformPrivateRelationTargetTargetQueryKey(
  params: Parameters<typeof client.platform.private.relation.target>[0],
) {
  return ['platform', '/platform/private/relation/target/{target}', params] as const
}

export function getPlatformPrivateRelationTargetTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.relation.target>[0],
  options?: Parameters<ReturnType<typeof client.platform.private.relation.target>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateRelationTargetTargetQueryKey>
  >({
    queryKey: getPlatformPrivateRelationTargetTargetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private.relation
        .target(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.platform.private.relation.target>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateRelationTargetTargetQueryKey>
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
      ...getPlatformPrivateRelationTargetTargetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPrivateRelationTargetTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.relation.target>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateRelationTargetTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.relation.target>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformPrivateRelationTargetTargetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getPlatformPrivateTargetExpressionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.target.expression.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.target.expression.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.platform.private.target.expression.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.private.target.expression.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateTargetExpressionQueryKey>
  >({
    queryKey: getPlatformPrivateTargetExpressionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private.target.expression.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.private.target.expression.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateTargetExpressionQueryKey>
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
      ...getPlatformPrivateTargetExpressionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPrivateTargetExpression<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.private.target.expression.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateTargetExpressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.private.target.expression.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPlatformPrivateTargetExpressionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.platform.private.target>[0],
) {
  return ['platform', '/platform/private/target/{target}', params] as const
}

export function getPlatformPrivateTargetTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.target>[0],
  options?: Parameters<ReturnType<typeof client.platform.private.target>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPrivateTargetTargetQueryKey>
  >({
    queryKey: getPlatformPrivateTargetTargetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.private
        .target(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.platform.private.target>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateTargetTargetQueryKey>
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
      ...getPlatformPrivateTargetTargetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPrivateTargetTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.private.target>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPrivateTargetTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.private.target>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformPrivateTargetTargetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getPlatformPublicAssociationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.association.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.platform.public.association.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.association.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicAssociationQueryKey>
  >({
    queryKey: getPlatformPublicAssociationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.association.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.association.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicAssociationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.association.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlatformPublicAssociationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformPublicAssociation<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.association.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicAssociationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.association.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlatformPublicAssociationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformPublicAssociationFilterQueryKey(
  options?: Parameters<typeof client.platform.public.association.filter.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/public/association/filter', keyArgs] as const
}

export function getPlatformPublicAssociationFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.association.filter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.filter.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.platform.public.association.filter.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.association.filter.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicAssociationFilterQueryKey>
  >({
    queryKey: getPlatformPublicAssociationFilterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.association.filter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.association.filter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicAssociationFilterQueryKey>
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
      ...getPlatformPublicAssociationFilterQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPublicAssociationFilter<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.association.filter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicAssociationFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.association.filter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformPublicAssociationFilterQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getPlatformPublicEvidenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.evidence.get>>['error'], null>,
>(options: Parameters<typeof client.platform.public.evidence.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicEvidenceQueryKey>
  >({
    queryKey: getPlatformPublicEvidenceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.evidence.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicEvidenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.evidence.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlatformPublicEvidenceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformPublicEvidence<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.evidence.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicEvidenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.evidence.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlatformPublicEvidenceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getPlatformPublicEvidenceFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.platform.public.evidence.filter.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicEvidenceFilterQueryKey>
  >({
    queryKey: getPlatformPublicEvidenceFilterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.evidence.filter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicEvidenceFilterQueryKey>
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
      ...getPlatformPublicEvidenceFilterQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPublicEvidenceFilter<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicEvidenceFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.evidence.filter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformPublicEvidenceFilterQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getPlatformPublicSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.search.get>>['error'], null>,
>(options: Parameters<typeof client.platform.public.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.platform.public.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicSearchQueryKey>
  >({
    queryKey: getPlatformPublicSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlatformPublicSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformPublicSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.platform.public.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlatformPublicSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformPublicUtilsMetricsQueryKey() {
  return ['platform', '/platform/public/utils/metrics'] as const
}

export function getPlatformPublicUtilsMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.platform.public.utils.metrics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicUtilsMetricsQueryKey>
  >({
    queryKey: getPlatformPublicUtilsMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.utils.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformPublicUtilsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformPublicUtilsMetrics<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformPublicUtilsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformPublicUtilsPingQueryKey() {
  return ['platform', '/platform/public/utils/ping'] as const
}

export function getPlatformPublicUtilsPingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.platform.public.utils.ping.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicUtilsPingQueryKey>
  >({
    queryKey: getPlatformPublicUtilsPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.utils.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformPublicUtilsPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformPublicUtilsPing<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformPublicUtilsPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformPublicUtilsStatsQueryKey() {
  return ['platform', '/platform/public/utils/stats'] as const
}

export function getPlatformPublicUtilsStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.platform.public.utils.stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicUtilsStatsQueryKey>
  >({
    queryKey: getPlatformPublicUtilsStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.utils.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformPublicUtilsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformPublicUtilsStats<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformPublicUtilsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformPublicUtilsTherapeuticareasQueryKey() {
  return ['platform', '/platform/public/utils/therapeuticareas'] as const
}

export function getPlatformPublicUtilsTherapeuticareasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.platform.public.utils.therapeuticareas.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicUtilsTherapeuticareasQueryKey>
  >({
    queryKey: getPlatformPublicUtilsTherapeuticareasQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.utils.therapeuticareas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsTherapeuticareasQueryKey>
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
      ...getPlatformPublicUtilsTherapeuticareasQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformPublicUtilsTherapeuticareas<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsTherapeuticareasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.therapeuticareas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformPublicUtilsTherapeuticareasQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPlatformPublicUtilsVersionQueryKey() {
  return ['platform', '/platform/public/utils/version'] as const
}

export function getPlatformPublicUtilsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.version.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.platform.public.utils.version.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.public.utils.version.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPublicUtilsVersionQueryKey>
  >({
    queryKey: getPlatformPublicUtilsVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.public.utils.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformPublicUtilsVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformPublicUtilsVersion<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.public.utils.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformPublicUtilsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.public.utils.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformPublicUtilsVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlatformSwaggerQueryKey() {
  return ['platform', '/platform/swagger'] as const
}

export function getPlatformSwaggerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.swagger.get>>['error'], null>,
>(options?: Parameters<typeof client.platform.swagger.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformSwaggerQueryKey>
  >({
    queryKey: getPlatformSwaggerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.swagger.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformSwagger<
  TData = Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.swagger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformSwaggerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.swagger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformSwaggerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformSwagger<
  TData = Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.swagger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformSwaggerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.swagger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformSwaggerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
