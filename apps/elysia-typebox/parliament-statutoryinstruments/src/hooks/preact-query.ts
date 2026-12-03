import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1BusinessItemIdQueryKey(
  params: Parameters<typeof client.api.v1.BusinessItem>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/BusinessItem/{id}', params, keyArgs] as const
}

export function getApiV1BusinessItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.BusinessItem>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BusinessItemIdQueryKey>
  >({
    queryKey: getApiV1BusinessItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .BusinessItem(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.v1.BusinessItem>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BusinessItemIdQueryKey>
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
      ...getApiV1BusinessItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BusinessItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.BusinessItem>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.BusinessItem>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BusinessItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.BusinessItem>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BusinessItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1LayingBodyQueryKey() {
  return ['api', '/api/v1/LayingBody'] as const
}

export function getApiV1LayingBodyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.LayingBody.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LayingBodyQueryKey>
  >({
    queryKey: getApiV1LayingBodyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.LayingBody.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LayingBodyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.LayingBody.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1LayingBodyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LayingBody<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.LayingBody.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LayingBodyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.LayingBody.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1LayingBodyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ProcedureQueryKey() {
  return ['api', '/api/v1/Procedure'] as const
}

export function getApiV1ProcedureQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.Procedure.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProcedureQueryKey>
  >({
    queryKey: getApiV1ProcedureQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.Procedure.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Procedure<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProcedureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Procedure.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ProcedureQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Procedure<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.Procedure.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProcedureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Procedure.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ProcedureQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ProcedureIdQueryKey(params: Parameters<typeof client.api.v1.Procedure>[0]) {
  return ['api', '/api/v1/Procedure/{id}', params] as const
}

export function getApiV1ProcedureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Procedure>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.Procedure>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProcedureIdQueryKey>
  >({
    queryKey: getApiV1ProcedureIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .Procedure(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.v1.Procedure>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProcedureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Procedure>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ProcedureIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ProcedureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.Procedure>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.Procedure>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProcedureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Procedure>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ProcedureIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ProposedNegativeStatutoryInstrumentQueryKey(
  options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ProposedNegativeStatutoryInstrument', keyArgs] as const
}

export function getApiV1ProposedNegativeStatutoryInstrumentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentQueryKey>
  >({
    queryKey: getApiV1ProposedNegativeStatutoryInstrumentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.ProposedNegativeStatutoryInstrument.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentQueryKey>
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
      ...getApiV1ProposedNegativeStatutoryInstrumentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProposedNegativeStatutoryInstrument<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ProposedNegativeStatutoryInstrumentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey(
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
) {
  return ['api', '/api/v1/ProposedNegativeStatutoryInstrument/{id}', params] as const
}

export function getApiV1ProposedNegativeStatutoryInstrumentIdQueryOptions<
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
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey>
  >({
    queryKey: getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .ProposedNegativeStatutoryInstrument(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey>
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
      ...getApiV1ProposedNegativeStatutoryInstrumentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProposedNegativeStatutoryInstrumentId<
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
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getApiV1ProposedNegativeStatutoryInstrumentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey(
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
) {
  return ['api', '/api/v1/ProposedNegativeStatutoryInstrument/{id}/BusinessItems', params] as const
}

export function getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryOptions<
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
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.ProposedNegativeStatutoryInstrument>['BusinessItems']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey>
  >({
    queryKey: getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .ProposedNegativeStatutoryInstrument(params)
        .BusinessItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey>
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
      ...getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems<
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
  params: Parameters<typeof client.api.v1.ProposedNegativeStatutoryInstrument>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getApiV1StatutoryInstrumentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatutoryInstrumentQueryKey>
  >({
    queryKey: getApiV1StatutoryInstrumentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.StatutoryInstrument.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatutoryInstrumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1StatutoryInstrumentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1StatutoryInstrument<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.StatutoryInstrument.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatutoryInstrumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.StatutoryInstrument.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1StatutoryInstrumentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1StatutoryInstrumentIdQueryKey(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
) {
  return ['api', '/api/v1/StatutoryInstrument/{id}', params] as const
}

export function getApiV1StatutoryInstrumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatutoryInstrumentIdQueryKey>
  >({
    queryKey: getApiV1StatutoryInstrumentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .StatutoryInstrument(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatutoryInstrumentIdQueryKey>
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
      ...getApiV1StatutoryInstrumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1StatutoryInstrumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatutoryInstrumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.StatutoryInstrument>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1StatutoryInstrumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1StatutoryInstrumentIdBusinessItemsQueryKey(
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
) {
  return ['api', '/api/v1/StatutoryInstrument/{id}/BusinessItems', params] as const
}

export function getApiV1StatutoryInstrumentIdBusinessItemsQueryOptions<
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
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1StatutoryInstrumentIdBusinessItemsQueryKey>
  >({
    queryKey: getApiV1StatutoryInstrumentIdBusinessItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .StatutoryInstrument(params)
        .BusinessItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatutoryInstrumentIdBusinessItemsQueryKey>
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
      ...getApiV1StatutoryInstrumentIdBusinessItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1StatutoryInstrumentIdBusinessItems<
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
  params: Parameters<typeof client.api.v1.StatutoryInstrument>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.StatutoryInstrument>['BusinessItems']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1StatutoryInstrumentIdBusinessItemsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getApiV1StatutoryInstrumentIdBusinessItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
