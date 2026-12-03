import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createApiV1Chapters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chapters.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChaptersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.chapters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChaptersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiV1ChaptersChapterNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chapters>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChaptersChapterNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.chapters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1ChaptersChapterNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiV1ChaptersChapterNumberVerses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chapters>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChaptersChapterNumberVersesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1ChaptersChapterNumberVersesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiV1ChaptersChapterNumberVersesVerseNumber<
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
  params: () => Parameters<typeof client.api.v1.chapters>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.chapters>['verses']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1ChaptersChapterNumberVersesVerseNumberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createApiV1Verses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verses.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1VersesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1VersesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAuthOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.oauth.token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.oauth.token.post>[0]
            options?: Parameters<typeof client.auth.oauth.token.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthOauthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
