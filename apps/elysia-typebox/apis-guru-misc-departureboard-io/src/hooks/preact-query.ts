import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetArrivalsAndDeparturesByCRSKey() {
  return ['getArrivalsAndDeparturesByCRS'] as const
}

export function getGetArrivalsByCRSKey() {
  return ['getArrivalsByCRS'] as const
}

export function getGetDeparturesByCRSKey() {
  return ['getDeparturesByCRS'] as const
}

export function getGetFastestDeparturesByCRSKey() {
  return ['getFastestDeparturesByCRS'] as const
}

export function getGetNextDeparturesByCRSKey() {
  return ['getNextDeparturesByCRS'] as const
}

export function getGetServiceDetailsByIDKey() {
  return ['getServiceDetailsByID'] as const
}

export function getGetArrivalsAndDeparturesByCRSCRSQueryKey(
  params: Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'getArrivalsAndDeparturesByCRS',
    '/getArrivalsAndDeparturesByCRS/{CRS}',
    params,
    keyArgs,
  ] as const
}

export function getGetArrivalsAndDeparturesByCRSCRSQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetArrivalsAndDeparturesByCRSCRSQueryKey>
  >({
    queryKey: getGetArrivalsAndDeparturesByCRSCRSQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .getArrivalsAndDeparturesByCRS(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGetArrivalsAndDeparturesByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetArrivalsAndDeparturesByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetArrivalsAndDeparturesByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetArrivalsAndDeparturesByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetArrivalsAndDeparturesByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetArrivalsAndDeparturesByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetArrivalsByCRSCRSQueryKey(
  params: Parameters<typeof client.getArrivalsByCRS>[0],
  options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getArrivalsByCRS', '/getArrivalsByCRS/{CRS}', params, keyArgs] as const
}

export function getGetArrivalsByCRSCRSQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsByCRS>[0],
  options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetArrivalsByCRSCRSQueryKey>
  >({
    queryKey: getGetArrivalsByCRSCRSQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .getArrivalsByCRS(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGetArrivalsByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsByCRS>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetArrivalsByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetArrivalsByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetArrivalsByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getArrivalsByCRS>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetArrivalsByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetArrivalsByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetDeparturesByCRSCRSQueryKey(
  params: Parameters<typeof client.getDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDeparturesByCRS', '/getDeparturesByCRS/{CRS}', params, keyArgs] as const
}

export function getGetDeparturesByCRSCRSQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetDeparturesByCRSCRSQueryKey>
  >({
    queryKey: getGetDeparturesByCRSCRSQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .getDeparturesByCRS(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGetDeparturesByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getDeparturesByCRS>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetDeparturesByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetDeparturesByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetDeparturesByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getDeparturesByCRS>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetDeparturesByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetDeparturesByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetFastestDeparturesByCRSCRSQueryKey(
  params: Parameters<typeof client.getFastestDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getFastestDeparturesByCRS', '/getFastestDeparturesByCRS/{CRS}', params, keyArgs] as const
}

export function getGetFastestDeparturesByCRSCRSQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getFastestDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetFastestDeparturesByCRSCRSQueryKey>
  >({
    queryKey: getGetFastestDeparturesByCRSCRSQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .getFastestDeparturesByCRS(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGetFastestDeparturesByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getFastestDeparturesByCRS>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetFastestDeparturesByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetFastestDeparturesByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetFastestDeparturesByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getFastestDeparturesByCRS>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetFastestDeparturesByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetFastestDeparturesByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetNextDeparturesByCRSCRSQueryKey(
  params: Parameters<typeof client.getNextDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getNextDeparturesByCRS', '/getNextDeparturesByCRS/{CRS}', params, keyArgs] as const
}

export function getGetNextDeparturesByCRSCRSQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getNextDeparturesByCRS>[0],
  options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetNextDeparturesByCRSCRSQueryKey>
  >({
    queryKey: getGetNextDeparturesByCRSCRSQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .getNextDeparturesByCRS(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGetNextDeparturesByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getNextDeparturesByCRS>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetNextDeparturesByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetNextDeparturesByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetNextDeparturesByCRSCRS<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getNextDeparturesByCRS>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetNextDeparturesByCRSCRSQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetNextDeparturesByCRSCRSQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetServiceDetailsByIDServiceIDQueryKey(
  params: Parameters<typeof client.getServiceDetailsByID>[0],
  options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getServiceDetailsByID', '/getServiceDetailsByID/{serviceID}', params, keyArgs] as const
}

export function getGetServiceDetailsByIDServiceIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getServiceDetailsByID>[0],
  options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetServiceDetailsByIDServiceIDQueryKey>
  >({
    queryKey: getGetServiceDetailsByIDServiceIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .getServiceDetailsByID(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGetServiceDetailsByIDServiceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getServiceDetailsByID>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetServiceDetailsByIDServiceIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetServiceDetailsByIDServiceIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetServiceDetailsByIDServiceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.getServiceDetailsByID>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetServiceDetailsByIDServiceIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetServiceDetailsByIDServiceIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
