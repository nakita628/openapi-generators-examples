import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getBooksKey() {
  return ['books'] as const
}

export function getSentencesKey() {
  return ['sentences'] as const
}

export function getBooksQueryKey() {
  return ['books', '/books'] as const
}

export function getBooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.get>>['error'], null>,
>(options?: Parameters<typeof client.books.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.books.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBooksQueryKey>
  >({
    queryKey: getBooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBooks<
  TData = Extract<Awaited<ReturnType<typeof client.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.books.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBooksIdSentencesQueryKey(params: Parameters<typeof client.books>[0]) {
  return ['books', '/books/{id}/sentences', params] as const
}

export function getBooksIdSentencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books>[0],
  options?: Parameters<ReturnType<typeof client.books>['sentences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksIdSentencesQueryKey>
  >({
    queryKey: getBooksIdSentencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .books(params)
        .sentences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBooksIdSentences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.books>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBooksIdSentencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books>['sentences']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBooksIdSentencesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSentencesQueryKey() {
  return ['sentences', '/sentences'] as const
}

export function getSentencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sentences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sentences.get>>['error'], null>,
>(options?: Parameters<typeof client.sentences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sentences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSentencesQueryKey>
  >({
    queryKey: getSentencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sentences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSentences<
  TData = Extract<Awaited<ReturnType<typeof client.sentences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sentences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sentences.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSentencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sentences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSentencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSentencesIdQueryKey(params: Parameters<typeof client.sentences>[0]) {
  return ['sentences', '/sentences/{id}', params] as const
}

export function getSentencesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sentences>[0],
  options?: Parameters<ReturnType<typeof client.sentences>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSentencesIdQueryKey>
  >({
    queryKey: getSentencesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sentences(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSentencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sentences>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSentencesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sentences>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSentencesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
