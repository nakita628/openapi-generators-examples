import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1DonationsCarbonCalculateQueryKey(
  options: Parameters<typeof client.api.v1.donations.carbon_calculate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/donations/carbon_calculate', keyArgs] as const
}

export function getApiV1DonationsCarbonCalculateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.donations.carbon_calculate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DonationsCarbonCalculateQueryKey>
  >({
    queryKey: getApiV1DonationsCarbonCalculateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.donations.carbon_calculate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DonationsCarbonCalculate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsCarbonCalculateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.donations.carbon_calculate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1DonationsCarbonCalculateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1DonationsCarbonCalculate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsCarbonCalculateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.donations.carbon_calculate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1DonationsCarbonCalculateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1DonationsCarbonStatsQueryKey(
  options?: Parameters<typeof client.api.v1.donations.carbon_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/donations/carbon_stats', keyArgs] as const
}

export function getApiV1DonationsCarbonStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.donations.carbon_stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DonationsCarbonStatsQueryKey>
  >({
    queryKey: getApiV1DonationsCarbonStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.donations.carbon_stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DonationsCarbonStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsCarbonStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.donations.carbon_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1DonationsCarbonStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1DonationsCarbonStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsCarbonStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.donations.carbon_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1DonationsCarbonStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1DonationsCreateMutationKey() {
  return ['api', '/api/v1/donations/create', 'POST'] as const
}

export function getPostApiV1DonationsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.donations.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.donations.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.donations.create.post>[0]
      options: Parameters<typeof client.api.v1.donations.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DonationsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.donations.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DonationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.donations.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.donations.create.post>[0]
          options: Parameters<typeof client.api.v1.donations.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DonationsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DonationsCryptoCalculateQueryKey(
  options: Parameters<typeof client.api.v1.donations.crypto_calculate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/donations/crypto_calculate', keyArgs] as const
}

export function getApiV1DonationsCryptoCalculateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.donations.crypto_calculate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DonationsCryptoCalculateQueryKey>
  >({
    queryKey: getApiV1DonationsCryptoCalculateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.donations.crypto_calculate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DonationsCryptoCalculate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsCryptoCalculateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.donations.crypto_calculate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1DonationsCryptoCalculateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1DonationsCryptoCalculate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsCryptoCalculateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.donations.crypto_calculate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1DonationsCryptoCalculateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1DonationsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.donations.index.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/donations/index', keyArgs] as const
}

export function getApiV1DonationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.donations.index.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.donations.index.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.donations.index.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DonationsIndexQueryKey>
  >({
    queryKey: getApiV1DonationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.donations.index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DonationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.donations.index.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.index.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.donations.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1DonationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1DonationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.donations.index.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.index.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.donations.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1DonationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1DonationsShowQueryKey(
  options: Parameters<typeof client.api.v1.donations.show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/donations/show', keyArgs] as const
}

export function getApiV1DonationsShowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.donations.show.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.donations.show.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.donations.show.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DonationsShowQueryKey>
  >({
    queryKey: getApiV1DonationsShowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.donations.show.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DonationsShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.donations.show.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.donations.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1DonationsShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1DonationsShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.donations.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.donations.show.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.donations.show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DonationsShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.donations.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1DonationsShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1NonprofitsListQueryKey(
  options?: Parameters<typeof client.api.v1.nonprofits.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nonprofits/list', keyArgs] as const
}

export function getApiV1NonprofitsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.nonprofits.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NonprofitsListQueryKey>
  >({
    queryKey: getApiV1NonprofitsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.nonprofits.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NonprofitsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NonprofitsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.nonprofits.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1NonprofitsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1NonprofitsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NonprofitsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.nonprofits.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1NonprofitsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1NonprofitsShowQueryKey(
  options: Parameters<typeof client.api.v1.nonprofits.show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nonprofits/show', keyArgs] as const
}

export function getApiV1NonprofitsShowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.nonprofits.show.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NonprofitsShowQueryKey>
  >({
    queryKey: getApiV1NonprofitsShowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.nonprofits.show.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NonprofitsShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NonprofitsShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.nonprofits.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1NonprofitsShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1NonprofitsShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NonprofitsShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.nonprofits.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1NonprofitsShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
