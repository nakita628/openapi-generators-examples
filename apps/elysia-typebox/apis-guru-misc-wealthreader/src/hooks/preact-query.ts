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

export function getEntitiesKey() {
  return ['entities'] as const
}

export function getErrorCodesKey() {
  return ['error-codes'] as const
}

export function getEntitiesQueryKey() {
  return ['entities', '/entities'] as const
}

export function getEntitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesQueryKey>
  >({
    queryKey: getEntitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEntities<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEntities<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEntitiesMutationKey() {
  return ['entities', '/entities', 'POST'] as const
}

export function getPostEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.entities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.entities.post>[0]
      options?: Parameters<typeof client.entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.entities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.entities.post>[0]
          options?: Parameters<typeof client.entities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEntitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getErrorCodesQueryKey(
  options?: Parameters<(typeof client)['error-codes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['error-codes', '/error-codes', keyArgs] as const
}

export function getErrorCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['error-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['error-codes']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['error-codes']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['error-codes']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getErrorCodesQueryKey>
  >({
    queryKey: getErrorCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['error-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useErrorCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['error-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['error-codes']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['error-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getErrorCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['error-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getErrorCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseErrorCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['error-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['error-codes']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['error-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getErrorCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['error-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getErrorCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
