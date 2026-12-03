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

export function getSimilarityKey() {
  return ['similarity'] as const
}

export function getSongKey() {
  return ['song'] as const
}

export function getPostSimilarityByContentMutationKey() {
  return ['similarity', '/similarity/by_content', 'POST'] as const
}

export function getPostSimilarityByContentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.by_content.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.similarity.by_content.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.similarity.by_content.post>[0]
      options?: Parameters<typeof client.similarity.by_content.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimilarityByContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.similarity.by_content.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSimilarityByContent<
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.by_content.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.similarity.by_content.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.similarity.by_content.post>[0]
          options?: Parameters<typeof client.similarity.by_content.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSimilarityByContentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSimilarityBySongQueryKey(
  options: Parameters<typeof client.similarity.by_song.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['similarity', '/similarity/by_song', keyArgs] as const
}

export function getSimilarityBySongQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.similarity.by_song.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.by_song.get>>['error'], null>,
>(options: Parameters<typeof client.similarity.by_song.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.similarity.by_song.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSimilarityBySongQueryKey>
  >({
    queryKey: getSimilarityBySongQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.similarity.by_song.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSimilarityBySong<
  TData = Extract<
    Awaited<ReturnType<typeof client.similarity.by_song.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.by_song.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.similarity.by_song.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSimilarityBySongQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similarity.by_song.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSimilarityBySongQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSimilarityBySong<
  TData = Extract<
    Awaited<ReturnType<typeof client.similarity.by_song.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.by_song.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.similarity.by_song.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSimilarityBySongQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similarity.by_song.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSimilarityBySongQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSongSearchQueryKey(options: Parameters<typeof client.song.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['song', '/song/search', keyArgs] as const
}

export function getSongSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.song.search.get>>['error'], null>,
>(options: Parameters<typeof client.song.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSongSearchQueryKey>
  >({
    queryKey: getSongSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.song.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSongSearch<
  TData = Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.song.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSongSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.song.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSongSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSongSearch<
  TData = Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.song.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSongSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.song.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSongSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
