import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getPirateGenerateInsultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.generate.insult.get>>['error'], null>,
>(options?: Parameters<typeof client.pirate.generate.insult.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pirate.generate.insult.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPirateGenerateInsultQueryKey>
  >({
    queryKey: getPirateGenerateInsultQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pirate.generate.insult.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPirateGenerateInsultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pirate.generate.insult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPirateGenerateInsultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePirateGenerateInsult<
  TData = Extract<
    Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.generate.insult.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPirateGenerateInsultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pirate.generate.insult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPirateGenerateInsultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPirateGenerateLoremIpsumQueryKey(
  options?: Parameters<(typeof client.pirate.generate)['lorem-ipsum']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pirate', '/pirate/generate/lorem-ipsum', keyArgs] as const
}

export function getPirateGenerateLoremIpsumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.pirate.generate)['lorem-ipsum']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPirateGenerateLoremIpsumQueryKey>
  >({
    queryKey: getPirateGenerateLoremIpsumQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pirate.generate['lorem-ipsum'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPirateGenerateLoremIpsumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.pirate.generate)['lorem-ipsum']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPirateGenerateLoremIpsumQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePirateGenerateLoremIpsum<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPirateGenerateLoremIpsumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.pirate.generate)['lorem-ipsum']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPirateGenerateLoremIpsumQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPirateGenerateNameQueryKey(
  options?: Parameters<typeof client.pirate.generate.name.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pirate', '/pirate/generate/name', keyArgs] as const
}

export function getPirateGenerateNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.generate.name.get>>['error'], null>,
>(options?: Parameters<typeof client.pirate.generate.name.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pirate.generate.name.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPirateGenerateNameQueryKey>
  >({
    queryKey: getPirateGenerateNameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pirate.generate.name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPirateGenerateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pirate.generate.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPirateGenerateNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePirateGenerateName<
  TData = Extract<
    Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.generate.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPirateGenerateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pirate.generate.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPirateGenerateNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPirateTranslateQueryKey(
  options: Parameters<typeof client.pirate.translate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pirate', '/pirate/translate', keyArgs] as const
}

export function getPirateTranslateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.translate.get>>['error'], null>,
>(options: Parameters<typeof client.pirate.translate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPirateTranslateQueryKey>
  >({
    queryKey: getPirateTranslateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pirate.translate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePirateTranslate<
  TData = Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.translate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPirateTranslateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pirate.translate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPirateTranslateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePirateTranslate<
  TData = Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.translate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPirateTranslateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pirate.translate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPirateTranslateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
