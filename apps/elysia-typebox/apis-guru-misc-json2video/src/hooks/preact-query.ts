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

export function getMoviesKey() {
  return ['movies'] as const
}

export function getMoviesQueryKey() {
  return ['movies', '/movies'] as const
}

export function getMoviesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.get>>['error'], null>,
>(options?: Parameters<typeof client.movies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesQueryKey>
  >({
    queryKey: getMoviesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMovies<
  TData = Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMovies<
  TData = Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMoviesMutationKey() {
  return ['movies', '/movies', 'POST'] as const
}

export function getPostMoviesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.movies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.movies.post>[0]
      options?: Parameters<typeof client.movies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMoviesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.movies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMovies<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.movies.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.movies.post>[0]
          options?: Parameters<typeof client.movies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMoviesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
