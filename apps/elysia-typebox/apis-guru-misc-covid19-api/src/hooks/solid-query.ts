import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createCountry<
  TData = Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCountryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.country.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCountryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCountryAll<
  TData = Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.all.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCountryAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.country.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCountryAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCountryCode<
  TData = Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.code.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCountryCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.country.code.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCountryCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHelpCountries<
  TData = Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help.countries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHelpCountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help.countries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHelpCountriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReportCountryAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.all.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.country.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportCountryAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportCountryAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReportCountryCode<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.code.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.code.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.country.code.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportCountryCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.code.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportCountryCodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReportCountryName<
  TData = Extract<
    Awaited<ReturnType<typeof client.report.country.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.country.name.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.country.name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportCountryNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportCountryNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReportTotals<
  TData = Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.totals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReportTotalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.totals.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportTotalsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createTotals<
  TData = Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTotalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.totals.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTotalsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
