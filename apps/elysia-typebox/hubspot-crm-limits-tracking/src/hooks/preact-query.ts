import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmLimits202609AssociationsLabelsQueryKey(
  options?: Parameters<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/limits/2026-09/associations/labels', keyArgs] as const
}

export function getCrmLimits202609AssociationsLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609AssociationsLabelsQueryKey>
  >({
    queryKey: getCrmLimits202609AssociationsLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09'].associations.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609AssociationsLabels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609AssociationsLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLimits202609AssociationsLabelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609AssociationsLabels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609AssociationsLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLimits202609AssociationsLabelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmLimits202609AssociationsRecordsFromQueryKey() {
  return ['crm', '/crm/limits/2026-09/associations/records/from'] as const
}

export function getCrmLimits202609AssociationsRecordsFromQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609AssociationsRecordsFromQueryKey>
  >({
    queryKey: getCrmLimits202609AssociationsRecordsFromQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09'].associations.records.from.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609AssociationsRecordsFrom<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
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
              (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609AssociationsRecordsFromQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLimits202609AssociationsRecordsFromQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609AssociationsRecordsFrom<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']>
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
              (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609AssociationsRecordsFromQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLimits202609AssociationsRecordsFromQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
) {
  return ['crm', '/crm/limits/2026-09/associations/records/{fromObjectTypeId}/to', params] as const
}

export function getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey>
  >({
    queryKey: getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09'].associations
        .records(params)
        .to.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609AssociationsRecordsFromObjectTypeIdTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.limits)['2026-09']['associations']['records']
              >['to']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609AssociationsRecordsFromObjectTypeIdTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.limits)['2026-09']['associations']['records']
              >['to']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
  >[0],
) {
  return [
    'crm',
    '/crm/limits/2026-09/associations/records/{fromObjectTypeId}/{toObjectTypeId}',
    params,
    params2,
  ] as const
}

export function getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey>
  >({
    queryKey: getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09'].associations
        .records(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmLimits202609CalculatedPropertiesQueryKey() {
  return ['crm', '/crm/limits/2026-09/calculated-properties'] as const
}

export function getCrmLimits202609CalculatedPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609CalculatedPropertiesQueryKey>
  >({
    queryKey: getCrmLimits202609CalculatedPropertiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09']['calculated-properties'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609CalculatedProperties<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609CalculatedPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLimits202609CalculatedPropertiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609CalculatedProperties<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609CalculatedPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLimits202609CalculatedPropertiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmLimits202609CustomObjectTypesQueryKey() {
  return ['crm', '/crm/limits/2026-09/custom-object-types'] as const
}

export function getCrmLimits202609CustomObjectTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609CustomObjectTypesQueryKey>
  >({
    queryKey: getCrmLimits202609CustomObjectTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09']['custom-object-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609CustomObjectTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609CustomObjectTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLimits202609CustomObjectTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609CustomObjectTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609CustomObjectTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLimits202609CustomObjectTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmLimits202609CustomPropertiesQueryKey() {
  return ['crm', '/crm/limits/2026-09/custom-properties'] as const
}

export function getCrmLimits202609CustomPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609CustomPropertiesQueryKey>
  >({
    queryKey: getCrmLimits202609CustomPropertiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09']['custom-properties'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609CustomProperties<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609CustomPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLimits202609CustomPropertiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609CustomProperties<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609CustomPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLimits202609CustomPropertiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmLimits202609PipelinesQueryKey() {
  return ['crm', '/crm/limits/2026-09/pipelines'] as const
}

export function getCrmLimits202609PipelinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.limits)['2026-09']['pipelines']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609PipelinesQueryKey>
  >({
    queryKey: getCrmLimits202609PipelinesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09'].pipelines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609Pipelines<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609PipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['pipelines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmLimits202609PipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609Pipelines<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609PipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['pipelines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmLimits202609PipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmLimits202609RecordsQueryKey() {
  return ['crm', '/crm/limits/2026-09/records'] as const
}

export function getCrmLimits202609RecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.limits)['2026-09']['records']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLimits202609RecordsQueryKey>
  >({
    queryKey: getCrmLimits202609RecordsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.limits['2026-09'].records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLimits202609Records<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609RecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmLimits202609RecordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmLimits202609Records<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLimits202609RecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmLimits202609RecordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
