import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getAnythingNumbersQueryKey() {
  return ['anything', '/anything/numbers'] as const
}

export function getAnythingNumbersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingNumbersQueryKey>
  >({
    queryKey: getAnythingNumbersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.numbers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingNumbersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAnythingStringsQueryKey() {
  return ['anything', '/anything/strings'] as const
}

export function getAnythingStringsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.strings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingStringsQueryKey>
  >({
    queryKey: getAnythingStringsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.strings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingStrings<
  TData = Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingStringsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.strings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingStringsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAnythingJsonschemaFormatsQueryKey() {
  return ['anything', '/anything/jsonschema-formats'] as const
}

export function getAnythingJsonschemaFormatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.anything)['jsonschema-formats']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingJsonschemaFormatsQueryKey>
  >({
    queryKey: getAnythingJsonschemaFormatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything['jsonschema-formats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingJsonschemaFormats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingJsonschemaFormatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['jsonschema-formats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingJsonschemaFormatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAnythingOasFormatsQueryKey() {
  return ['anything', '/anything/oas-formats'] as const
}

export function getAnythingOasFormatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.anything)['oas-formats']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingOasFormatsQueryKey>
  >({
    queryKey: getAnythingOasFormatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything['oas-formats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingOasFormats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingOasFormatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['oas-formats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingOasFormatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAnythingBooleansQueryKey() {
  return ['anything', '/anything/booleans'] as const
}

export function getAnythingBooleansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.booleans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.booleans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.booleans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingBooleansQueryKey>
  >({
    queryKey: getAnythingBooleansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.booleans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingBooleans<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.booleans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.booleans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingBooleansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.booleans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingBooleansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
