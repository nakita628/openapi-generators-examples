import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getShakespeareKey() {
  return ['shakespeare'] as const
}

export function getShakespeareGenerateInsultQueryKey(
  options?: Parameters<typeof client.shakespeare.generate.insult.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shakespeare', '/shakespeare/generate/insult', keyArgs] as const
}

export function getShakespeareGenerateInsultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.shakespeare.generate.insult.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShakespeareGenerateInsultQueryKey>
  >({
    queryKey: getShakespeareGenerateInsultQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shakespeare.generate.insult.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShakespeareGenerateInsult<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareGenerateInsultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.generate.insult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShakespeareGenerateInsultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShakespeareGenerateInsult<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareGenerateInsultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.generate.insult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShakespeareGenerateInsultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShakespeareGenerateLoremIpsumQueryKey(
  options?: Parameters<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shakespeare', '/shakespeare/generate/lorem-ipsum', keyArgs] as const
}

export function getShakespeareGenerateLoremIpsumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShakespeareGenerateLoremIpsumQueryKey>
  >({
    queryKey: getShakespeareGenerateLoremIpsumQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shakespeare.generate['lorem-ipsum'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShakespeareGenerateLoremIpsum<
  TData = Extract<
    Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareGenerateLoremIpsumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShakespeareGenerateLoremIpsumQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShakespeareGenerateLoremIpsum<
  TData = Extract<
    Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareGenerateLoremIpsumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShakespeareGenerateLoremIpsumQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShakespeareGenerateNameQueryKey(
  options?: Parameters<typeof client.shakespeare.generate.name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shakespeare', '/shakespeare/generate/name', keyArgs] as const
}

export function getShakespeareGenerateNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>['error'], null>,
>(options?: Parameters<typeof client.shakespeare.generate.name.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShakespeareGenerateNameQueryKey>
  >({
    queryKey: getShakespeareGenerateNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shakespeare.generate.name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShakespeareGenerateName<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareGenerateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.generate.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShakespeareGenerateNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShakespeareGenerateName<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareGenerateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.generate.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShakespeareGenerateNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShakespeareQuoteQueryKey() {
  return ['shakespeare', '/shakespeare/quote'] as const
}

export function getShakespeareQuoteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.quote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.quote.get>>['error'], null>,
>(options?: Parameters<typeof client.shakespeare.quote.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shakespeare.quote.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShakespeareQuoteQueryKey>
  >({
    queryKey: getShakespeareQuoteQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shakespeare.quote.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShakespeareQuote<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.quote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.quote.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shakespeare.quote.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareQuoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShakespeareQuoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShakespeareQuote<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.quote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.quote.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shakespeare.quote.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareQuoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShakespeareQuoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShakespeareTranslateQueryKey(
  options: Parameters<typeof client.shakespeare.translate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shakespeare', '/shakespeare/translate', keyArgs] as const
}

export function getShakespeareTranslateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.translate.get>>['error'], null>,
>(options: Parameters<typeof client.shakespeare.translate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shakespeare.translate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShakespeareTranslateQueryKey>
  >({
    queryKey: getShakespeareTranslateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shakespeare.translate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShakespeareTranslate<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.translate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareTranslateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shakespeare.translate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getShakespeareTranslateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShakespeareTranslate<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.translate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShakespeareTranslateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shakespeare.translate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getShakespeareTranslateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
