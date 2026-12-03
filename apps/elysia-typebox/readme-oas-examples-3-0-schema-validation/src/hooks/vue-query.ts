import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getAnythingNumbersQueryKey() {
  return ['anything', '/anything/numbers'] as const
}

export function getAnythingNumbersQueryOptions(
  options?: Parameters<typeof client.anything.numbers.get>[0],
) {
  return {
    queryKey: getAnythingNumbersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.anything.numbers.get>>, { error: null }>['data'],
          ReturnType<typeof getAnythingNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingNumbersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.numbers.get({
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

export function getAnythingStringsQueryKey() {
  return ['anything', '/anything/strings'] as const
}

export function getAnythingStringsQueryOptions(
  options?: Parameters<typeof client.anything.strings.get>[0],
) {
  return {
    queryKey: getAnythingStringsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.strings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingStrings<
  TData = Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
          ReturnType<typeof getAnythingStringsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingStringsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.strings.get({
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

export function getAnythingJsonschemaFormatsQueryKey() {
  return ['anything', '/anything/jsonschema-formats'] as const
}

export function getAnythingJsonschemaFormatsQueryOptions(
  options?: Parameters<(typeof client.anything)['jsonschema-formats']['get']>[0],
) {
  return {
    queryKey: getAnythingJsonschemaFormatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything['jsonschema-formats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.anything)['jsonschema-formats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingJsonschemaFormatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['jsonschema-formats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingJsonschemaFormatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything['jsonschema-formats'].get({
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

export function getAnythingOasFormatsQueryKey() {
  return ['anything', '/anything/oas-formats'] as const
}

export function getAnythingOasFormatsQueryOptions(
  options?: Parameters<(typeof client.anything)['oas-formats']['get']>[0],
) {
  return {
    queryKey: getAnythingOasFormatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything['oas-formats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.anything)['oas-formats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingOasFormatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['oas-formats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingOasFormatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything['oas-formats'].get({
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

export function getAnythingBooleansQueryKey() {
  return ['anything', '/anything/booleans'] as const
}

export function getAnythingBooleansQueryOptions(
  options?: Parameters<typeof client.anything.booleans.get>[0],
) {
  return {
    queryKey: getAnythingBooleansQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.booleans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.booleans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.booleans.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingBooleansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.booleans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingBooleansQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.booleans.get({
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
