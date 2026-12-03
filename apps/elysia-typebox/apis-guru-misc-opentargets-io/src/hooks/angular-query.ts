import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPlatformDocs<
  TData = Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.docs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.platform.docs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.docs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlatformDocsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPlatformDocsSwaggerUi<
  TData = Extract<
    Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.platform.docs)['swagger-ui']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlatformDocsSwaggerUiQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPlatformPrivateAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.autocomplete.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlatformPrivateAutocompleteQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPlatformPrivateBesthitsearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.besthitsearch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPrivateBesthitsearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostPlatformPrivateDisease<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.private.disease.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPrivateDiseaseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPlatformPrivateDiseaseDisease<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.disease>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.platform.private.disease>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPrivateDiseaseDiseaseQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPlatformPrivateDrugDRUGID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.drug>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.platform.private.drug>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPlatformPrivateDrugDRUGIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPlatformPrivateEcoECOID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.eco>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.platform.private.eco>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPrivateEcoECOIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostPlatformPrivateEnrichmentTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.enrichment.targets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPrivateEnrichmentTargetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPlatformPrivateQuicksearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.quicksearch.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlatformPrivateQuicksearchQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPlatformPrivateRelation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.relation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPrivateRelationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPlatformPrivateRelationDiseaseDisease<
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
  params: () => Parameters<typeof client.platform.private.relation.disease>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPrivateRelationDiseaseDiseaseQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPlatformPrivateRelationTargetTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.relation.target>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.platform.private.relation.target>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPrivateRelationTargetTargetQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostPlatformPrivateTarget<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.private.target.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPrivateTargetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPlatformPrivateTargetExpression<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.private.target.expression.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.target.expression.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPlatformPrivateTargetExpressionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPostPlatformPrivateTargetExpression<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.private.target.expression.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPrivateTargetExpressionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPlatformPrivateTargetTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.private.target>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.platform.private.target>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPrivateTargetTargetQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPlatformPublicAssociation<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.association.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlatformPublicAssociationQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPlatformPublicAssociationFilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.association.filter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.filter.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPublicAssociationFilterQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPostPlatformPublicAssociationFilter<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.association.filter.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPublicAssociationFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPlatformPublicEvidence<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.evidence.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.evidence.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlatformPublicEvidenceQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPlatformPublicEvidence<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.evidence.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPublicEvidenceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPlatformPublicEvidenceFilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPublicEvidenceFilterQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPostPlatformPublicEvidenceFilter<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.evidence.filter.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlatformPublicEvidenceFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPlatformPublicSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.public.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlatformPublicSearchQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPlatformPublicUtilsMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.metrics.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlatformPublicUtilsMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPlatformPublicUtilsPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.ping.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlatformPublicUtilsPingQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPlatformPublicUtilsStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.stats.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlatformPublicUtilsStatsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPlatformPublicUtilsTherapeuticareas<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.therapeuticareas.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPublicUtilsTherapeuticareasQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPlatformPublicUtilsVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.public.utils.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.public.utils.version.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlatformPublicUtilsVersionQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPlatformSwagger<
  TData = Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.swagger.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.platform.swagger.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformSwaggerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.swagger.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlatformSwaggerQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
