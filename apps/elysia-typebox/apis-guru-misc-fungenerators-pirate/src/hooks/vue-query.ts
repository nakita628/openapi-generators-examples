import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getPirateKey() {
  return ['pirate'] as const
}

export function getPirateGenerateInsultQueryKey(
  options?: Parameters<typeof client.pirate.generate.insult.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pirate', '/pirate/generate/insult', keyArgs] as const
}

export function getPirateGenerateInsultQueryOptions(
  options?: Parameters<typeof client.pirate.generate.insult.get>[0],
) {
  return {
    queryKey: getPirateGenerateInsultQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pirate.generate.insult.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePirateGenerateInsult<
  TData = Extract<
    Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.generate.insult.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPirateGenerateInsultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pirate.generate.insult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPirateGenerateInsultQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pirate.generate.insult.get({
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

export function getPirateGenerateLoremIpsumQueryKey(
  options?: Parameters<(typeof client.pirate.generate)['lorem-ipsum']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pirate', '/pirate/generate/lorem-ipsum', keyArgs] as const
}

export function getPirateGenerateLoremIpsumQueryOptions(
  options?: Parameters<(typeof client.pirate.generate)['lorem-ipsum']['get']>[0],
) {
  return {
    queryKey: getPirateGenerateLoremIpsumQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pirate.generate['lorem-ipsum'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePirateGenerateLoremIpsum<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPirateGenerateLoremIpsumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.pirate.generate)['lorem-ipsum']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPirateGenerateLoremIpsumQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pirate.generate['lorem-ipsum'].get({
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

export function getPirateGenerateNameQueryKey(
  options?: Parameters<typeof client.pirate.generate.name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pirate', '/pirate/generate/name', keyArgs] as const
}

export function getPirateGenerateNameQueryOptions(
  options?: Parameters<typeof client.pirate.generate.name.get>[0],
) {
  return {
    queryKey: getPirateGenerateNameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pirate.generate.name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePirateGenerateName<
  TData = Extract<
    Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.generate.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPirateGenerateNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pirate.generate.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPirateGenerateNameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pirate.generate.name.get({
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

export function getPirateTranslateQueryKey(
  options: Parameters<typeof client.pirate.translate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pirate', '/pirate/translate', keyArgs] as const
}

export function getPirateTranslateQueryOptions(
  options: Parameters<typeof client.pirate.translate.get>[0],
) {
  return {
    queryKey: getPirateTranslateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pirate.translate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePirateTranslate<
  TData = Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.translate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
          ReturnType<typeof getPirateTranslateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pirate.translate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPirateTranslateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pirate.translate.get({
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
