import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useAnythingNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useAnythingStrings<
  TData = Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingStringsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingStrings<
  TData = Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingStringsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useAnythingJsonschemaFormats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingJsonschemaFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['jsonschema-formats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingJsonschemaFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingJsonschemaFormats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingJsonschemaFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['jsonschema-formats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingJsonschemaFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useAnythingOasFormats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingOasFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['oas-formats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingOasFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingOasFormats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingOasFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['oas-formats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingOasFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useAnythingBooleans<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.booleans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.booleans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingBooleansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.booleans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingBooleansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingBooleans<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.booleans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.booleans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingBooleansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.booleans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingBooleansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
