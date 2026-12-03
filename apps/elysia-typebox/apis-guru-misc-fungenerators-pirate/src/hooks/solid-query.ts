import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPirateGenerateInsult<
  TData = Extract<
    Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.generate.insult.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pirate.generate.insult.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPirateGenerateInsultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pirate.generate.insult.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPirateGenerateInsultQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPirateGenerateLoremIpsum<
  TData = Extract<
    Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.pirate.generate)['lorem-ipsum']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPirateGenerateLoremIpsumQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.pirate.generate)['lorem-ipsum']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPirateGenerateLoremIpsumQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPirateGenerateName<
  TData = Extract<
    Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.generate.name.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pirate.generate.name.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPirateGenerateNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pirate.generate.name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPirateGenerateNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPirateTranslate<
  TData = Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pirate.translate.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pirate.translate.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPirateTranslateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pirate.translate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPirateTranslateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
