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

export function getAuthKey() {
  return ['auth'] as const
}

export function getApiV1ChaptersQueryKey(
  options: Parameters<typeof client.api.v1.chapters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chapters', keyArgs] as const
}

export function getApiV1ChaptersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chapters.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.chapters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChaptersQueryKey>
  >({
    queryKey: getApiV1ChaptersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.chapters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Chapters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chapters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.chapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1ChaptersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Chapters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chapters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.chapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1ChaptersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ChaptersChapterNumberQueryKey(
  params: Parameters<typeof client.api.v1.chapters>[0],
  options: Parameters<ReturnType<typeof client.api.v1.chapters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chapters/{chapter_number}', params, keyArgs] as const
}

export function getApiV1ChaptersChapterNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  options: Parameters<ReturnType<typeof client.api.v1.chapters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChaptersChapterNumberQueryKey>
  >({
    queryKey: getApiV1ChaptersChapterNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chapters(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ChaptersChapterNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChaptersChapterNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.chapters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ChaptersChapterNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ChaptersChapterNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChaptersChapterNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.chapters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ChaptersChapterNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ChaptersChapterNumberVersesQueryKey(
  params: Parameters<typeof client.api.v1.chapters>[0],
  options: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chapters/{chapter_number}/verses', params, keyArgs] as const
}

export function getApiV1ChaptersChapterNumberVersesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  options: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChaptersChapterNumberVersesQueryKey>
  >({
    queryKey: getApiV1ChaptersChapterNumberVersesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chapters(params)
        .verses.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ChaptersChapterNumberVerses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChaptersChapterNumberVersesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ChaptersChapterNumberVersesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ChaptersChapterNumberVerses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChaptersChapterNumberVersesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ChaptersChapterNumberVersesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey(
  params: Parameters<typeof client.api.v1.chapters>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/chapters/{chapter_number}/verses/{verse_number}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1ChaptersChapterNumberVersesVerseNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey>
  >({
    queryKey: getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chapters(params)
        .verses(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ChaptersChapterNumberVersesVerseNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ChaptersChapterNumberVersesVerseNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ChaptersChapterNumberVersesVerseNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chapters>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ChaptersChapterNumberVersesVerseNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VersesQueryKey(options: Parameters<typeof client.api.v1.verses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/verses', keyArgs] as const
}

export function getApiV1VersesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verses.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.verses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VersesQueryKey>
  >({
    queryKey: getApiV1VersesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.verses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Verses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VersesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1VersesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Verses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VersesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1VersesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthOauthTokenMutationKey() {
  return ['auth', '/auth/oauth/token', 'POST'] as const
}

export function getPostAuthOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.oauth.token.post>[0]
      options?: Parameters<typeof client.auth.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.oauth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.oauth.token.post>[0]
          options?: Parameters<typeof client.auth.oauth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthOauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
