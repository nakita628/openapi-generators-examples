import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostSimilarityByContent<
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.by_content.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSimilarityByContentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectSimilarityBySong<
  TData = Extract<
    Awaited<ReturnType<typeof client.similarity.by_song.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.by_song.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.similarity.by_song.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSimilarityBySongQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.similarity.by_song.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSimilarityBySongQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSongSearch<
  TData = Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.song.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.song.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSongSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.song.search.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSongSearchQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
