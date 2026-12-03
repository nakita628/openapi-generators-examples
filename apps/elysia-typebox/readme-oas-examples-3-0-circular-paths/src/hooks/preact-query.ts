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

export function getAnythingKey() {
  return ['anything'] as const
}

export function getAnythingQueryKey() {
  return ['anything', '/anything'] as const
}

export function getAnythingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryKey>
  >({
    queryKey: getAnythingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnything<
  TData = Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnything<
  TData = Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAnythingMutationKey() {
  return ['anything', '/anything', 'PUT'] as const
}

export function getPutAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.put>[0]
      options?: Parameters<typeof client.anything.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnything<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.anything.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.put>[0]
          options?: Parameters<typeof client.anything.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnythingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnythingMutationKey() {
  return ['anything', '/anything', 'POST'] as const
}

export function getPostAnythingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.post>[0]
      options?: Parameters<typeof client.anything.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnything<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.anything.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.anything.post>[0]
          options?: Parameters<typeof client.anything.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
