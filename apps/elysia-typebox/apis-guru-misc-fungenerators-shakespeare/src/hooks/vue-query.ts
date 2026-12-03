import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getShakespeareGenerateInsultQueryOptions(
  options?: Parameters<typeof client.shakespeare.generate.insult.get>[0],
) {
  return {
    queryKey: getShakespeareGenerateInsultQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shakespeare.generate.insult.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.generate.insult.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShakespeareGenerateInsultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.generate.insult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShakespeareGenerateInsultQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shakespeare.generate.insult.get({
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

export function getShakespeareGenerateLoremIpsumQueryKey(
  options?: Parameters<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shakespeare', '/shakespeare/generate/lorem-ipsum', keyArgs] as const
}

export function getShakespeareGenerateLoremIpsumQueryOptions(
  options?: Parameters<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>[0],
) {
  return {
    queryKey: getShakespeareGenerateLoremIpsumQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shakespeare.generate['lorem-ipsum'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.shakespeare.generate)['lorem-ipsum']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShakespeareGenerateLoremIpsumQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getShakespeareGenerateLoremIpsumQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shakespeare.generate['lorem-ipsum'].get({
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

export function getShakespeareGenerateNameQueryKey(
  options?: Parameters<typeof client.shakespeare.generate.name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shakespeare', '/shakespeare/generate/name', keyArgs] as const
}

export function getShakespeareGenerateNameQueryOptions(
  options?: Parameters<typeof client.shakespeare.generate.name.get>[0],
) {
  return {
    queryKey: getShakespeareGenerateNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shakespeare.generate.name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.generate.name.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShakespeareGenerateNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.generate.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShakespeareGenerateNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shakespeare.generate.name.get({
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

export function getShakespeareQuoteQueryKey() {
  return ['shakespeare', '/shakespeare/quote'] as const
}

export function getShakespeareQuoteQueryOptions(
  options?: Parameters<typeof client.shakespeare.quote.get>[0],
) {
  return {
    queryKey: getShakespeareQuoteQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shakespeare.quote.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.quote.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.quote.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShakespeareQuoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shakespeare.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShakespeareQuoteQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shakespeare.quote.get({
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

export function getShakespeareTranslateQueryKey(
  options: Parameters<typeof client.shakespeare.translate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shakespeare', '/shakespeare/translate', keyArgs] as const
}

export function getShakespeareTranslateQueryOptions(
  options: Parameters<typeof client.shakespeare.translate.get>[0],
) {
  return {
    queryKey: getShakespeareTranslateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shakespeare.translate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shakespeare.translate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShakespeareTranslateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shakespeare.translate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShakespeareTranslateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shakespeare.translate.get({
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
