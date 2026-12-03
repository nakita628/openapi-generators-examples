import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectMovies<
  TData = Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostMovies<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMoviesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
