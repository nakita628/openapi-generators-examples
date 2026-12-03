import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCountryKey() {
  return ['country'] as const
}

export function getHelpKey() {
  return ['help'] as const
}

export function getReportKey() {
  return ['report'] as const
}

export function getTotalsKey() {
  return ['totals'] as const
}

export function getCountryQueryKey(options: Parameters<typeof client.country.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['country', '/country', keyArgs] as const
}

export function getCountryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.get>>['error'], null>,
>(options: Parameters<typeof client.country.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCountryQueryKey>
  >({
    queryKey: getCountryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.country.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCountry<
  TData = Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.country.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCountryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCountry<
  TData = Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.country.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCountryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCountryAllQueryKey(options?: Parameters<typeof client.country.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['country', '/country/all', keyArgs] as const
}

export function getCountryAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.all.get>>['error'], null>,
>(options?: Parameters<typeof client.country.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCountryAllQueryKey>
  >({
    queryKey: getCountryAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.country.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCountryAll<
  TData = Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountryAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.country.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCountryAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCountryAll<
  TData = Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountryAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.country.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCountryAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCountryCodeQueryKey(options: Parameters<typeof client.country.code.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['country', '/country/code', keyArgs] as const
}

export function getCountryCodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.code.get>>['error'], null>,
>(options: Parameters<typeof client.country.code.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCountryCodeQueryKey>
  >({
    queryKey: getCountryCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.country.code.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCountryCode<
  TData = Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.code.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountryCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.country.code.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCountryCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCountryCode<
  TData = Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.code.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountryCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.country.code.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCountryCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHelpCountriesQueryKey(
  options?: Parameters<typeof client.help.countries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['help', '/help/countries', keyArgs] as const
}

export function getHelpCountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.help.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHelpCountriesQueryKey>
  >({
    queryKey: getHelpCountriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.help.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHelpCountries<
  TData = Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHelpCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHelpCountries<
  TData = Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHelpCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHelpCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportCountryAllQueryKey(
  options: Parameters<typeof client.report.country.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/country/all', keyArgs] as const
}

export function getReportCountryAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.all.get>>['error'], null>,
>(options: Parameters<typeof client.report.country.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.country.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportCountryAllQueryKey>
  >({
    queryKey: getReportCountryAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.country.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportCountryAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.country.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportCountryAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportCountryAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportCountryAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.country.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportCountryAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportCountryAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportCountryCodeQueryKey(
  options: Parameters<typeof client.report.country.code.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/country/code', keyArgs] as const
}

export function getReportCountryCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.code.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.code.get>>['error'], null>,
>(options: Parameters<typeof client.report.country.code.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.country.code.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportCountryCodeQueryKey>
  >({
    queryKey: getReportCountryCodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.country.code.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportCountryCode<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.code.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.code.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.country.code.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportCountryCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.code.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportCountryCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportCountryCode<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.code.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.code.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.country.code.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportCountryCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.code.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportCountryCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportCountryNameQueryKey(
  options: Parameters<typeof client.report.country.name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/country/name', keyArgs] as const
}

export function getReportCountryNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.name.get>>['error'], null>,
>(options: Parameters<typeof client.report.country.name.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.country.name.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportCountryNameQueryKey>
  >({
    queryKey: getReportCountryNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.country.name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportCountryName<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.country.name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportCountryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportCountryNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportCountryName<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.name.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.report.country.name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportCountryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportCountryNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportTotalsQueryKey(options?: Parameters<typeof client.report.totals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/totals', keyArgs] as const
}

export function getReportTotalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.totals.get>>['error'], null>,
>(options?: Parameters<typeof client.report.totals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportTotalsQueryKey>
  >({
    queryKey: getReportTotalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.report.totals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReportTotals<
  TData = Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.totals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportTotalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportTotals<
  TData = Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.totals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportTotalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTotalsQueryKey(options?: Parameters<typeof client.totals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['totals', '/totals', keyArgs] as const
}

export function getTotalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.get>>['error'], null>,
>(options?: Parameters<typeof client.totals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTotalsQueryKey>
  >({
    queryKey: getTotalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.totals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTotals<
  TData = Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTotalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTotals<
  TData = Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTotalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTotalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
