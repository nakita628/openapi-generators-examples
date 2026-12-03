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

export function getWaybackKey() {
  return ['wayback'] as const
}

export function getWaybackV1AvailableQueryKey(
  options: Parameters<typeof client.wayback.v1.available.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wayback', '/wayback/v1/available', keyArgs] as const
}

export function getWaybackV1AvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wayback.v1.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wayback.v1.available.get>>['error'], null>,
>(options: Parameters<typeof client.wayback.v1.available.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wayback.v1.available.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWaybackV1AvailableQueryKey>
  >({
    queryKey: getWaybackV1AvailableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wayback.v1.available.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWaybackV1Available<
  TData = Extract<
    Awaited<ReturnType<typeof client.wayback.v1.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wayback.v1.available.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wayback.v1.available.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWaybackV1AvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wayback.v1.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWaybackV1AvailableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWaybackV1Available<
  TData = Extract<
    Awaited<ReturnType<typeof client.wayback.v1.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wayback.v1.available.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wayback.v1.available.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWaybackV1AvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wayback.v1.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWaybackV1AvailableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWaybackV1AvailableMutationKey() {
  return ['wayback', '/wayback/v1/available', 'POST'] as const
}

export function getPostWaybackV1AvailableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wayback.v1.available.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wayback.v1.available.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.wayback.v1.available.post>[0]
      options: Parameters<typeof client.wayback.v1.available.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWaybackV1AvailableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wayback.v1.available.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWaybackV1Available<
  TError = Exclude<Awaited<ReturnType<typeof client.wayback.v1.available.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.wayback.v1.available.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.wayback.v1.available.post>[0]
          options: Parameters<typeof client.wayback.v1.available.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWaybackV1AvailableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
