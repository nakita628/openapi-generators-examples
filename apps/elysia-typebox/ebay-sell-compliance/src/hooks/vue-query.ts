import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getListingViolationKey() {
  return ['listing_violation'] as const
}

export function getListingViolationSummaryKey() {
  return ['listing_violation_summary'] as const
}

export function getSuppressListingViolationKey() {
  return ['suppress_listing_violation'] as const
}

export function getListingViolationQueryKey(
  options: Parameters<typeof client.listing_violation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing_violation', '/listing_violation', keyArgs] as const
}

export function getListingViolationQueryOptions(
  options: Parameters<typeof client.listing_violation.get>[0],
) {
  return {
    queryKey: getListingViolationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing_violation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingViolation<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_violation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_violation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.listing_violation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.listing_violation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingViolationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listing_violation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingViolationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing_violation.get({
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

export function getListingViolationSummaryQueryKey(
  options?: Parameters<typeof client.listing_violation_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing_violation_summary', '/listing_violation_summary', keyArgs] as const
}

export function getListingViolationSummaryQueryOptions(
  options?: Parameters<typeof client.listing_violation_summary.get>[0],
) {
  return {
    queryKey: getListingViolationSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing_violation_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingViolationSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_violation_summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingViolationSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listing_violation_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListingViolationSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing_violation_summary.get({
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

export function getPostSuppressListingViolationMutationKey() {
  return ['suppress_listing_violation', '/suppress_listing_violation', 'POST'] as const
}

export function getPostSuppressListingViolationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppress_listing_violation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.suppress_listing_violation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.suppress_listing_violation.post>[0]
      options?: Parameters<typeof client.suppress_listing_violation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuppressListingViolationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suppress_listing_violation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuppressListingViolation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppress_listing_violation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.suppress_listing_violation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.suppress_listing_violation.post>[0]
            options?: Parameters<typeof client.suppress_listing_violation.post>[1]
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
  const mutationDefaults = getPostSuppressListingViolationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
