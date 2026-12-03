import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1BusinessItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.BusinessItem>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/BusinessItem/{id}', toValue(params), keyArgs] as const
}

export function getApiV1BusinessItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.BusinessItem>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BusinessItemIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .BusinessItem(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BusinessItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.BusinessItem>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BusinessItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BusinessItemIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .BusinessItem(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1LayingBodyQueryKey() {
  return ['api', '/api/v1/LayingBody'] as const
}

export function getApiV1LayingBodyQueryOptions(
  options?: Parameters<typeof client.api.v1.LayingBody.get>[0],
) {
  return {
    queryKey: getApiV1LayingBodyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.LayingBody.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LayingBody<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LayingBodyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.LayingBody.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LayingBodyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.LayingBody.get({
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

export function getApiV1ProcedureQueryKey() {
  return ['api', '/api/v1/Procedure'] as const
}

export function getApiV1ProcedureQueryOptions(
  options?: Parameters<typeof client.api.v1.Procedure.get>[0],
) {
  return {
    queryKey: getApiV1ProcedureQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Procedure.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Procedure<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ProcedureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Procedure.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ProcedureQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Procedure.get({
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

export function getApiV1ProcedureIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Procedure>[0]>,
) {
  return ['api', '/api/v1/Procedure/{id}', toValue(params)] as const
}

export function getApiV1ProcedureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Procedure>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Procedure>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProcedureIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Procedure(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProcedureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Procedure>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProcedureIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Procedure>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProcedureIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Procedure(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ProposedNegativeStatutoryInstrumentQueryKey(
  options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ProposedNegativeStatutoryInstrument', keyArgs] as const
}

export function getApiV1ProposedNegativeStatutoryInstrumentQueryOptions(
  options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0],
) {
  return {
    queryKey: getApiV1ProposedNegativeStatutoryInstrumentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.ProposedNegativeStatutoryInstrument.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProposedNegativeStatutoryInstrument<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ProposedNegativeStatutoryInstrumentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.ProposedNegativeStatutoryInstrument.get({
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

export function getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0]>,
) {
  return ['api', '/api/v1/ProposedNegativeStatutoryInstrument/{id}', toValue(params)] as const
}

export function getApiV1ProposedNegativeStatutoryInstrumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .ProposedNegativeStatutoryInstrument(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProposedNegativeStatutoryInstrumentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .ProposedNegativeStatutoryInstrument(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0]>,
) {
  return [
    'api',
    '/api/v1/ProposedNegativeStatutoryInstrument/{id}/BusinessItems',
    toValue(params),
  ] as const
}

export function getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .ProposedNegativeStatutoryInstrument(toValue(params))
        .BusinessItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.ProposedNegativeStatutoryInstrument
                >['BusinessItems']['get']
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
                  typeof client.api.v1.ProposedNegativeStatutoryInstrument
                >['BusinessItems']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .ProposedNegativeStatutoryInstrument(toValue(params))
          .BusinessItems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1StatutoryInstrumentQueryKey(
  options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/StatutoryInstrument', keyArgs] as const
}

export function getApiV1StatutoryInstrumentQueryOptions(
  options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0],
) {
  return {
    queryKey: getApiV1StatutoryInstrumentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.StatutoryInstrument.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1StatutoryInstrument<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatutoryInstrumentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StatutoryInstrumentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.StatutoryInstrument.get({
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

export function getApiV1StatutoryInstrumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.StatutoryInstrument>[0]>,
) {
  return ['api', '/api/v1/StatutoryInstrument/{id}', toValue(params)] as const
}

export function getApiV1StatutoryInstrumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.StatutoryInstrument>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1StatutoryInstrumentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .StatutoryInstrument(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1StatutoryInstrumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.StatutoryInstrument>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatutoryInstrumentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1StatutoryInstrumentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .StatutoryInstrument(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1StatutoryInstrumentIdBusinessItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.StatutoryInstrument>[0]>,
) {
  return ['api', '/api/v1/StatutoryInstrument/{id}/BusinessItems', toValue(params)] as const
}

export function getApiV1StatutoryInstrumentIdBusinessItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.StatutoryInstrument>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1StatutoryInstrumentIdBusinessItemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .StatutoryInstrument(toValue(params))
        .BusinessItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1StatutoryInstrumentIdBusinessItems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.StatutoryInstrument>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1StatutoryInstrumentIdBusinessItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1StatutoryInstrumentIdBusinessItemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .StatutoryInstrument(toValue(params))
          .BusinessItems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
