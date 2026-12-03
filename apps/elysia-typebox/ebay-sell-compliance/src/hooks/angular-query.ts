import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectListingViolation<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_violation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_violation.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.listing_violation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListingViolationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.listing_violation.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getListingViolationQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectListingViolationSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.listing_violation_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.listing_violation_summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingViolationSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSuppressListingViolation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.suppress_listing_violation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSuppressListingViolationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
