import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getApiV1ChaptersQueryOptions(
  options: Parameters<typeof client.api.v1.chapters.get>[0],
) {
  return {
    queryKey: getApiV1ChaptersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.chapters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Chapters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chapters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.chapters.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ChaptersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.chapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChaptersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.chapters.get({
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

export function getApiV1ChaptersChapterNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.chapters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chapters/{chapter_number}', toValue(params), keyArgs] as const
}

export function getApiV1ChaptersChapterNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.chapters>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ChaptersChapterNumberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .chapters(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChaptersChapterNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1ChaptersChapterNumberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .chapters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ChaptersChapterNumberVersesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chapters/{chapter_number}/verses', toValue(params), keyArgs] as const
}

export function getApiV1ChaptersChapterNumberVersesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.chapters>['verses']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ChaptersChapterNumberVersesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .chapters(toValue(params))
        .verses.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChaptersChapterNumberVersesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1ChaptersChapterNumberVersesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .chapters(toValue(params))
          .verses.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.chapters>['verses']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/chapters/{chapter_number}/verses/{verse_number}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1ChaptersChapterNumberVersesVerseNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.chapters>['verses']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .chapters(toValue(params))
        .verses(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.chapters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.chapters>['verses']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.chapters>['verses']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1ChaptersChapterNumberVersesVerseNumberQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .chapters(toValue(params))
          .verses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1VersesQueryKey(options: Parameters<typeof client.api.v1.verses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/verses', keyArgs] as const
}

export function getApiV1VersesQueryOptions(
  options: Parameters<typeof client.api.v1.verses.get>[0],
) {
  return {
    queryKey: getApiV1VersesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.verses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Verses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.verses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.verses.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1VersesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.verses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1VersesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.verses.get({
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
