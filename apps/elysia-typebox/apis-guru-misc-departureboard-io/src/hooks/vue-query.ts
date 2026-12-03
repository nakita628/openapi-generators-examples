import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'getArrivalsAndDeparturesByCRS',
    '/getArrivalsAndDeparturesByCRS/{CRS}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGetArrivalsAndDeparturesByCRSCRSQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetArrivalsAndDeparturesByCRSCRSQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .getArrivalsAndDeparturesByCRS(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.getArrivalsAndDeparturesByCRS>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getArrivalsAndDeparturesByCRS>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetArrivalsAndDeparturesByCRSCRSQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGetArrivalsAndDeparturesByCRSCRSQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .getArrivalsAndDeparturesByCRS(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetArrivalsByCRSCRSQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.getArrivalsByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getArrivalsByCRS', '/getArrivalsByCRS/{CRS}', toValue(params), keyArgs] as const
}

export function getGetArrivalsByCRSCRSQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.getArrivalsByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getArrivalsByCRS>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetArrivalsByCRSCRSQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .getArrivalsByCRS(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.getArrivalsByCRS>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getArrivalsByCRS>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetArrivalsByCRSCRSQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGetArrivalsByCRSCRSQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .getArrivalsByCRS(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetDeparturesByCRSCRSQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.getDeparturesByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getDeparturesByCRS', '/getDeparturesByCRS/{CRS}', toValue(params), keyArgs] as const
}

export function getGetDeparturesByCRSCRSQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.getDeparturesByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getDeparturesByCRS>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetDeparturesByCRSCRSQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .getDeparturesByCRS(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.getDeparturesByCRS>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getDeparturesByCRS>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetDeparturesByCRSCRSQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGetDeparturesByCRSCRSQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .getDeparturesByCRS(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetFastestDeparturesByCRSCRSQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.getFastestDeparturesByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'getFastestDeparturesByCRS',
    '/getFastestDeparturesByCRS/{CRS}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGetFastestDeparturesByCRSCRSQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.getFastestDeparturesByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetFastestDeparturesByCRSCRSQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .getFastestDeparturesByCRS(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.getFastestDeparturesByCRS>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getFastestDeparturesByCRS>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetFastestDeparturesByCRSCRSQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGetFastestDeparturesByCRSCRSQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .getFastestDeparturesByCRS(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetNextDeparturesByCRSCRSQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.getNextDeparturesByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'getNextDeparturesByCRS',
    '/getNextDeparturesByCRS/{CRS}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGetNextDeparturesByCRSCRSQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.getNextDeparturesByCRS>[0]>,
  options: Parameters<ReturnType<typeof client.getNextDeparturesByCRS>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetNextDeparturesByCRSCRSQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .getNextDeparturesByCRS(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.getNextDeparturesByCRS>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getNextDeparturesByCRS>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetNextDeparturesByCRSCRSQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGetNextDeparturesByCRSCRSQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .getNextDeparturesByCRS(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetServiceDetailsByIDServiceIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.getServiceDetailsByID>[0]>,
  options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'getServiceDetailsByID',
    '/getServiceDetailsByID/{serviceID}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGetServiceDetailsByIDServiceIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.getServiceDetailsByID>[0]>,
  options: Parameters<ReturnType<typeof client.getServiceDetailsByID>['get']>[0],
) {
  return {
    queryKey: computed(() => getGetServiceDetailsByIDServiceIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .getServiceDetailsByID(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.getServiceDetailsByID>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.getServiceDetailsByID>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetServiceDetailsByIDServiceIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGetServiceDetailsByIDServiceIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .getServiceDetailsByID(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
