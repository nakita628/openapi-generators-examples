import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getBooksQueryOptions(options?: Parameters<typeof client.books.get>[0]) {
  return {
    queryKey: getBooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBooks<
  TData = Extract<Awaited<ReturnType<typeof client.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.books.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.books.get>>, { error: null }>['data'],
          ReturnType<typeof getBooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.get({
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

export function getBooksIdSentencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books>[0]>,
) {
  return ['books', '/books/{id}/sentences', toValue(params)] as const
}

export function getBooksIdSentencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books>[0]>,
  options?: Parameters<ReturnType<typeof client.books>['sentences']['get']>[0],
) {
  return {
    queryKey: computed(() => getBooksIdSentencesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .books(toValue(params))
        .sentences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBooksIdSentences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.books>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books>['sentences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksIdSentencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books>['sentences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBooksIdSentencesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .books(toValue(params))
          .sentences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSentencesQueryKey() {
  return ['sentences', '/sentences'] as const
}

export function getSentencesQueryOptions(options?: Parameters<typeof client.sentences.get>[0]) {
  return {
    queryKey: getSentencesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sentences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSentences<
  TData = Extract<Awaited<ReturnType<typeof client.sentences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sentences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sentences.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sentences.get>>, { error: null }>['data'],
          ReturnType<typeof getSentencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sentences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSentencesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sentences.get({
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

export function getSentencesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sentences>[0]>,
) {
  return ['sentences', '/sentences/{id}', toValue(params)] as const
}

export function getSentencesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sentences>[0]>,
  options?: Parameters<ReturnType<typeof client.sentences>['get']>[0],
) {
  return {
    queryKey: computed(() => getSentencesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sentences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSentencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sentences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sentences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSentencesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sentences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSentencesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sentences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
