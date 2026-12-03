import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCrmLimits202609AssociationsLabelsQueryOptions(
  options?: Parameters<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>[0],
) {
  return {
    queryKey: getCrmLimits202609AssociationsLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09'].associations.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.limits)['2026-09']['associations']['labels']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmLimits202609AssociationsLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCrmLimits202609AssociationsLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09'].associations.labels.get({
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

export function getCrmLimits202609AssociationsRecordsFromQueryKey() {
  return ['crm', '/crm/limits/2026-09/associations/records/from'] as const
}

export function getCrmLimits202609AssociationsRecordsFromQueryOptions(
  options?: Parameters<
    (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
  >[0],
) {
  return {
    queryKey: getCrmLimits202609AssociationsRecordsFromQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09'].associations.records.from.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.limits)['2026-09']['associations']['records']['from']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmLimits202609AssociationsRecordsFromQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCrmLimits202609AssociationsRecordsFromQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09'].associations.records.from.get({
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

export function getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0]
  >,
) {
  return [
    'crm',
    '/crm/limits/2026-09/associations/records/{fromObjectTypeId}/to',
    toValue(params),
  ] as const
}

export function getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>['to']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09'].associations
        .records(toValue(params))
        .to.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCrmLimits202609AssociationsRecordsFromObjectTypeIdToQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09'].associations
          .records(toValue(params))
          .to.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>>[0]
  >,
) {
  return [
    'crm',
    '/crm/limits/2026-09/associations/records/{fromObjectTypeId}/{toObjectTypeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09'].associations
        .records(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.crm.limits)['2026-09']['associations']['records']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.limits)['2026-09']['associations']['records']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09'].associations
          .records(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmLimits202609CalculatedPropertiesQueryKey() {
  return ['crm', '/crm/limits/2026-09/calculated-properties'] as const
}

export function getCrmLimits202609CalculatedPropertiesQueryOptions(
  options?: Parameters<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>[0],
) {
  return {
    queryKey: getCrmLimits202609CalculatedPropertiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09']['calculated-properties'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.limits)['2026-09']['calculated-properties']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmLimits202609CalculatedPropertiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCrmLimits202609CalculatedPropertiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09']['calculated-properties'].get({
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

export function getCrmLimits202609CustomObjectTypesQueryKey() {
  return ['crm', '/crm/limits/2026-09/custom-object-types'] as const
}

export function getCrmLimits202609CustomObjectTypesQueryOptions(
  options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>[0],
) {
  return {
    queryKey: getCrmLimits202609CustomObjectTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09']['custom-object-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.crm.limits)['2026-09']['custom-object-types']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmLimits202609CustomObjectTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCrmLimits202609CustomObjectTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09']['custom-object-types'].get({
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

export function getCrmLimits202609CustomPropertiesQueryKey() {
  return ['crm', '/crm/limits/2026-09/custom-properties'] as const
}

export function getCrmLimits202609CustomPropertiesQueryOptions(
  options?: Parameters<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>[0],
) {
  return {
    queryKey: getCrmLimits202609CustomPropertiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09']['custom-properties'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['custom-properties']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmLimits202609CustomPropertiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCrmLimits202609CustomPropertiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09']['custom-properties'].get({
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

export function getCrmLimits202609PipelinesQueryKey() {
  return ['crm', '/crm/limits/2026-09/pipelines'] as const
}

export function getCrmLimits202609PipelinesQueryOptions(
  options?: Parameters<(typeof client.crm.limits)['2026-09']['pipelines']['get']>[0],
) {
  return {
    queryKey: getCrmLimits202609PipelinesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09'].pipelines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['pipelines']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmLimits202609PipelinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['pipelines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmLimits202609PipelinesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09'].pipelines.get({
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

export function getCrmLimits202609RecordsQueryKey() {
  return ['crm', '/crm/limits/2026-09/records'] as const
}

export function getCrmLimits202609RecordsQueryOptions(
  options?: Parameters<(typeof client.crm.limits)['2026-09']['records']['get']>[0],
) {
  return {
    queryKey: getCrmLimits202609RecordsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.limits['2026-09'].records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.crm.limits)['2026-09']['records']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmLimits202609RecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.limits)['2026-09']['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmLimits202609RecordsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.limits['2026-09'].records.get({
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
