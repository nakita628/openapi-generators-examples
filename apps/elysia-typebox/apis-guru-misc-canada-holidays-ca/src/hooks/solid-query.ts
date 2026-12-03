import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1QueryKey() {
  return ['api', '/api/v1'] as const
}

export function getApiV1QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueryKey>
  >({
    queryKey: getApiV1QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1HolidaysQueryKey(
  options?: Parameters<typeof client.api.v1.holidays.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/holidays', keyArgs] as const
}

export function getApiV1HolidaysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.holidays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.holidays.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.holidays.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.holidays.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1HolidaysQueryKey>
  >({
    queryKey: getApiV1HolidaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.holidays.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Holidays<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.holidays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.holidays.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.holidays.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1HolidaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.holidays.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1HolidaysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1HolidaysHolidayIdQueryKey(
  params: Parameters<typeof client.api.v1.holidays>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.holidays>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/holidays/{holidayId}', params, keyArgs] as const
}

export function getApiV1HolidaysHolidayIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.holidays>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.holidays>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.holidays>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.holidays>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1HolidaysHolidayIdQueryKey>
  >({
    queryKey: getApiV1HolidaysHolidayIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .holidays(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1HolidaysHolidayId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.holidays>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.holidays>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.holidays>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1HolidaysHolidayIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.holidays>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1HolidaysHolidayIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ProvincesQueryKey(
  options?: Parameters<typeof client.api.v1.provinces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/provinces', keyArgs] as const
}

export function getApiV1ProvincesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.provinces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.provinces.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.provinces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.provinces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProvincesQueryKey>
  >({
    queryKey: getApiV1ProvincesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.provinces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Provinces<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.provinces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.provinces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.provinces.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ProvincesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.provinces.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ProvincesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ProvincesProvinceIdQueryKey(
  params: Parameters<typeof client.api.v1.provinces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.provinces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/provinces/{provinceId}', params, keyArgs] as const
}

export function getApiV1ProvincesProvinceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.provinces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.provinces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.provinces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.provinces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.provinces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProvincesProvinceIdQueryKey>
  >({
    queryKey: getApiV1ProvincesProvinceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .provinces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ProvincesProvinceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.provinces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.provinces>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.provinces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.provinces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ProvincesProvinceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.provinces>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ProvincesProvinceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SpecQueryKey() {
  return ['api', '/api/v1/spec'] as const
}

export function getApiV1SpecQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.spec.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.spec.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SpecQueryKey>
  >({
    queryKey: getApiV1SpecQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.spec.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Spec<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.spec.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SpecQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.spec.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SpecQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
