import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSimilarityBySongQueryOptions(
  options: Parameters<typeof client.similarity.by_song.get>[0],
) {
  return {
    queryKey: getSimilarityBySongQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.similarity.by_song.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.similarity.by_song.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.similarity.by_song.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSimilarityBySongQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similarity.by_song.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSimilarityBySongQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.similarity.by_song.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSongSearchQueryKey(options: Parameters<typeof client.song.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['song', '/song/search', keyArgs] as const
}

export function getSongSearchQueryOptions(options: Parameters<typeof client.song.search.get>[0]) {
  return {
    queryKey: getSongSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.song.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSongSearch<
  TData = Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.song.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSongSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.song.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSongSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.song.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
