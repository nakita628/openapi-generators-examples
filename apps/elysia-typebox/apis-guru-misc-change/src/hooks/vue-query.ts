import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getApiV1DonationsCarbonCalculateQueryOptions(
  options: Parameters<typeof client.api.v1.donations.carbon_calculate.get>[0],
) {
  return {
    queryKey: getApiV1DonationsCarbonCalculateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.donations.carbon_calculate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.carbon_calculate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DonationsCarbonCalculateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1DonationsCarbonCalculateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.donations.carbon_calculate.get({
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

export function getApiV1DonationsCarbonStatsQueryKey(
  options?: Parameters<typeof client.api.v1.donations.carbon_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/donations/carbon_stats', keyArgs] as const
}

export function getApiV1DonationsCarbonStatsQueryOptions(
  options?: Parameters<typeof client.api.v1.donations.carbon_stats.get>[0],
) {
  return {
    queryKey: getApiV1DonationsCarbonStatsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.donations.carbon_stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.carbon_stats.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DonationsCarbonStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.donations.carbon_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DonationsCarbonStatsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.donations.carbon_stats.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiV1DonationsCryptoCalculateQueryOptions(
  options: Parameters<typeof client.api.v1.donations.crypto_calculate.get>[0],
) {
  return {
    queryKey: getApiV1DonationsCryptoCalculateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.donations.crypto_calculate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.crypto_calculate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DonationsCryptoCalculateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiV1DonationsCryptoCalculateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.donations.crypto_calculate.get({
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

export function getApiV1DonationsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.donations.index.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/donations/index', keyArgs] as const
}

export function getApiV1DonationsIndexQueryOptions(
  options?: Parameters<typeof client.api.v1.donations.index.get>[0],
) {
  return {
    queryKey: getApiV1DonationsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.donations.index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.index.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.index.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DonationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.donations.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DonationsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.donations.index.get({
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

export function getApiV1DonationsShowQueryKey(
  options: Parameters<typeof client.api.v1.donations.show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/donations/show', keyArgs] as const
}

export function getApiV1DonationsShowQueryOptions(
  options: Parameters<typeof client.api.v1.donations.show.get>[0],
) {
  return {
    queryKey: getApiV1DonationsShowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.donations.show.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.donations.show.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DonationsShowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.donations.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DonationsShowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.donations.show.get({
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

export function getApiV1NonprofitsListQueryKey(
  options?: Parameters<typeof client.api.v1.nonprofits.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nonprofits/list', keyArgs] as const
}

export function getApiV1NonprofitsListQueryOptions(
  options?: Parameters<typeof client.api.v1.nonprofits.list.get>[0],
) {
  return {
    queryKey: getApiV1NonprofitsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.nonprofits.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.nonprofits.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NonprofitsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.nonprofits.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NonprofitsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.nonprofits.list.get({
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

export function getApiV1NonprofitsShowQueryKey(
  options: Parameters<typeof client.api.v1.nonprofits.show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nonprofits/show', keyArgs] as const
}

export function getApiV1NonprofitsShowQueryOptions(
  options: Parameters<typeof client.api.v1.nonprofits.show.get>[0],
) {
  return {
    queryKey: getApiV1NonprofitsShowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.nonprofits.show.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.nonprofits.show.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NonprofitsShowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.nonprofits.show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NonprofitsShowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.nonprofits.show.get({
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
