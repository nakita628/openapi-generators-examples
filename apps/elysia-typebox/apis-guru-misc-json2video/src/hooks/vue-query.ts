import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getMoviesKey() {
  return ['movies'] as const
}

export function getMoviesQueryKey() {
  return ['movies', '/movies'] as const
}

export function getMoviesQueryOptions(options?: Parameters<typeof client.movies.get>[0]) {
  return {
    queryKey: getMoviesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMovies<
  TData = Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
          ReturnType<typeof getMoviesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMoviesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.movies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.movies.post>[0]
            options?: Parameters<typeof client.movies.post>[1]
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
