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

export function getApiAuthIntrospectQueryKey() {
  return ['api', '/api/auth/introspect'] as const
}

export function getApiAuthIntrospectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.introspect.get>>['error'], null>,
>(options?: Parameters<typeof client.api.auth.introspect.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.introspect.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthIntrospectQueryKey>
  >({
    queryKey: getApiAuthIntrospectQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.introspect.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAuthIntrospect<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.introspect.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthIntrospectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.introspect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAuthIntrospectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAuthIntrospect<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.introspect.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthIntrospectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.introspect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAuthIntrospectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ItemusagesMutationKey() {
  return ['api', '/api/v1/itemusages', 'POST'] as const
}

export function getPostApiV1ItemusagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.itemusages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.itemusages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.itemusages.post>[0]
      options?: Parameters<typeof client.api.v1.itemusages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ItemusagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.itemusages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Itemusages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.itemusages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.itemusages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.itemusages.post>[0]
          options?: Parameters<typeof client.api.v1.itemusages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ItemusagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SigninattemptsMutationKey() {
  return ['api', '/api/v1/signinattempts', 'POST'] as const
}

export function getPostApiV1SigninattemptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.signinattempts.post>[0]
      options?: Parameters<typeof client.api.v1.signinattempts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SigninattemptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.signinattempts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Signinattempts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.signinattempts.post>[0]
          options?: Parameters<typeof client.api.v1.signinattempts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SigninattemptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
