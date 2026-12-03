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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmAssociations202609DefinitionsConfigurationsAllQueryKey() {
  return ['crm', '/crm/associations/2026-09/definitions/configurations/all'] as const
}

export function getCrmAssociations202609DefinitionsConfigurationsAllQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmAssociations202609DefinitionsConfigurationsAllQueryKey>
  >({
    queryKey: getCrmAssociations202609DefinitionsConfigurationsAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.associations[
        '2026-09'
      ].definitions.configurations.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmAssociations202609DefinitionsConfigurationsAll<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmAssociations202609DefinitionsConfigurationsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmAssociations202609DefinitionsConfigurationsAllQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmAssociations202609DefinitionsConfigurationsAll<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmAssociations202609DefinitionsConfigurationsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.crm.associations)['2026-09']['definitions']['configurations']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmAssociations202609DefinitionsConfigurationsAllQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeQueryKey(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
) {
  return [
    'crm',
    '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}',
    params,
    params2,
  ] as const
}

export function getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeQueryKey
    >
  >({
    queryKey: getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.associations['2026-09'].definitions
        .configurations(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateMutationKey() {
  return [
    'crm',
    '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/create',
    'POST',
  ] as const
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['create']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.associations['2026-09'].definitions
        .configurations(params)(params2)
        .batch.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['create']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['create']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeMutationKey() {
  return [
    'crm',
    '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/purge',
    'POST',
  ] as const
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['purge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['purge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['purge']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['purge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.associations['2026-09'].definitions
        .configurations(params)(params2)
        .batch.purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['purge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['purge']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['purge']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['purge']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateMutationKey() {
  return [
    'crm',
    '/crm/associations/2026-09/definitions/configurations/{fromObjectType}/{toObjectType}/batch/update',
    'POST',
  ] as const
}

export function getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
          >['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.associations['2026-09'].definitions
        .configurations(params)(params2)
        .batch.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
        >['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.crm.associations)['2026-09']['definitions']['configurations']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.associations)['2026-09']['definitions']['configurations']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.crm.associations)['2026-09']['definitions']['configurations']
                >
              >['batch']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['update']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.crm.associations)['2026-09']['definitions']['configurations']
              >
            >['batch']['update']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmAssociations202609FromObjectTypeToObjectTypeLabelsQueryKey(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
) {
  return [
    'crm',
    '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
    params,
    params2,
  ] as const
}

export function getCrmAssociations202609FromObjectTypeToObjectTypeLabelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmAssociations202609FromObjectTypeToObjectTypeLabelsQueryKey>
  >({
    queryKey: getCrmAssociations202609FromObjectTypeToObjectTypeLabelsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.associations['2026-09'](params)(params2).labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmAssociations202609FromObjectTypeToObjectTypeLabels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmAssociations202609FromObjectTypeToObjectTypeLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmAssociations202609FromObjectTypeToObjectTypeLabelsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmAssociations202609FromObjectTypeToObjectTypeLabels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmAssociations202609FromObjectTypeToObjectTypeLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmAssociations202609FromObjectTypeToObjectTypeLabelsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmAssociations202609FromObjectTypeToObjectTypeLabelsMutationKey() {
  return ['crm', '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels', 'PUT'] as const
}

export function getPutCrmAssociations202609FromObjectTypeToObjectTypeLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmAssociations202609FromObjectTypeToObjectTypeLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.associations['2026-09'](params)(params2).labels.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmAssociations202609FromObjectTypeToObjectTypeLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutCrmAssociations202609FromObjectTypeToObjectTypeLabelsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmAssociations202609FromObjectTypeToObjectTypeLabelsMutationKey() {
  return [
    'crm',
    '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels',
    'POST',
  ] as const
}

export function getPostCrmAssociations202609FromObjectTypeToObjectTypeLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmAssociations202609FromObjectTypeToObjectTypeLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.associations['2026-09'](params)(params2).labels.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmAssociations202609FromObjectTypeToObjectTypeLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCrmAssociations202609FromObjectTypeToObjectTypeLabelsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdMutationKey() {
  return [
    'crm',
    '/crm/associations/2026-09/{fromObjectType}/{toObjectType}/labels/{associationTypeId}',
    'DELETE',
  ] as const
}

export function getDeleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.associations['2026-09'](params)(params2)
        .labels(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.associations)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.associations)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.associations)['2026-09']>>['labels']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
