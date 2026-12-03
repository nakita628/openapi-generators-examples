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

export function getListingViolationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_violation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_violation.get>>['error'], null>,
>(options: Parameters<typeof client.listing_violation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.listing_violation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListingViolationQueryKey>
  >({
    queryKey: getListingViolationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing_violation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listing_violation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingViolationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listing_violation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getListingViolationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingViolation<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_violation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_violation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listing_violation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingViolationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listing_violation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getListingViolationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListingViolationSummaryQueryKey(
  options?: Parameters<typeof client.listing_violation_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing_violation_summary', '/listing_violation_summary', keyArgs] as const
}

export function getListingViolationSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_violation_summary.get>>['error'], null>,
>(options?: Parameters<typeof client.listing_violation_summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingViolationSummaryQueryKey>
  >({
    queryKey: getListingViolationSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing_violation_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingViolationSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listing_violation_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListingViolationSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListingViolationSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_violation_summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListingViolationSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.listing_violation_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListingViolationSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
