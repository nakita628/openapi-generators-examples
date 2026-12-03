import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createShakespeareGenerateInsult<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShakespeareGenerateInsultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.generate.insult.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShakespeareGenerateInsultQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShakespeareGenerateLoremIpsum<
  TData = Extract<
    Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShakespeareGenerateLoremIpsumQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShakespeareGenerateLoremIpsumQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShakespeareGenerateName<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShakespeareGenerateNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.generate.name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShakespeareGenerateNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShakespeareQuote<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.quote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.quote.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.quote.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShakespeareQuoteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.quote.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShakespeareQuoteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShakespeareTranslate<
  TData = Extract<
    Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shakespeare.translate.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShakespeareTranslateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shakespeare.translate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getShakespeareTranslateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
