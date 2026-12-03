import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getCountryQueryOptions(options: Parameters<typeof client.country.get>[0]) {
  return {
    queryKey: getCountryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.country.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountry<
  TData = Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.country.get>>, { error: null }>['data'],
          ReturnType<typeof getCountryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.country.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCountryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.country.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCountryAllQueryKey(options?: Parameters<typeof client.country.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['country', '/country/all', keyArgs] as const
}

export function getCountryAllQueryOptions(options?: Parameters<typeof client.country.all.get>[0]) {
  return {
    queryKey: getCountryAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.country.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountryAll<
  TData = Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.country.all.get>>, { error: null }>['data'],
          ReturnType<typeof getCountryAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.country.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCountryAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.country.all.get({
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

export function getCountryCodeQueryKey(options: Parameters<typeof client.country.code.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['country', '/country/code', keyArgs] as const
}

export function getCountryCodeQueryOptions(options: Parameters<typeof client.country.code.get>[0]) {
  return {
    queryKey: getCountryCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.country.code.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountryCode<
  TData = Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.country.code.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.country.code.get>>, { error: null }>['data'],
          ReturnType<typeof getCountryCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.country.code.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCountryCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.country.code.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHelpCountriesQueryKey(
  options?: Parameters<typeof client.help.countries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['help', '/help/countries', keyArgs] as const
}

export function getHelpCountriesQueryOptions(
  options?: Parameters<typeof client.help.countries.get>[0],
) {
  return {
    queryKey: getHelpCountriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.help.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHelpCountries<
  TData = Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.help.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.help.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getHelpCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHelpCountriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.help.countries.get({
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

export function getReportCountryAllQueryKey(
  options: Parameters<typeof client.report.country.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/country/all', keyArgs] as const
}

export function getReportCountryAllQueryOptions(
  options: Parameters<typeof client.report.country.all.get>[0],
) {
  return {
    queryKey: getReportCountryAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.country.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.country.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.country.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportCountryAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportCountryAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.country.all.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportCountryCodeQueryKey(
  options: Parameters<typeof client.report.country.code.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/country/code', keyArgs] as const
}

export function getReportCountryCodeQueryOptions(
  options: Parameters<typeof client.report.country.code.get>[0],
) {
  return {
    queryKey: getReportCountryCodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.country.code.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.country.code.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.country.code.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportCountryCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.code.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportCountryCodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.country.code.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportCountryNameQueryKey(
  options: Parameters<typeof client.report.country.name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/country/name', keyArgs] as const
}

export function getReportCountryNameQueryOptions(
  options: Parameters<typeof client.report.country.name.get>[0],
) {
  return {
    queryKey: getReportCountryNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.country.name.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.report.country.name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.report.country.name.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportCountryNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.report.country.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportCountryNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.country.name.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportTotalsQueryKey(options?: Parameters<typeof client.report.totals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/totals', keyArgs] as const
}

export function getReportTotalsQueryOptions(
  options?: Parameters<typeof client.report.totals.get>[0],
) {
  return {
    queryKey: getReportTotalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.totals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportTotals<
  TData = Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.totals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.report.totals.get>>, { error: null }>['data'],
          ReturnType<typeof getReportTotalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportTotalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.totals.get({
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

export function getTotalsQueryKey(options?: Parameters<typeof client.totals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['totals', '/totals', keyArgs] as const
}

export function getTotalsQueryOptions(options?: Parameters<typeof client.totals.get>[0]) {
  return {
    queryKey: getTotalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.totals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTotals<
  TData = Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.totals.get>>, { error: null }>['data'],
          ReturnType<typeof getTotalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTotalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.totals.get({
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
