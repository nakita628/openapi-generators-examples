import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getMultipleResponsesKey() {
  return ['multiple-responses'] as const
}

export function getAnythingArrayOfPrimitivesQueryKey() {
  return ['anything', '/anything/array-of-primitives'] as const
}

export function getAnythingArrayOfPrimitivesQueryOptions(
  options?: Parameters<(typeof client.anything)['array-of-primitives']['get']>[0],
) {
  return {
    queryKey: getAnythingArrayOfPrimitivesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything['array-of-primitives'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingArrayOfPrimitives<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingArrayOfPrimitivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['array-of-primitives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingArrayOfPrimitivesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything['array-of-primitives'].get({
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

export function getAnythingObjectQueryKey() {
  return ['anything', '/anything/object'] as const
}

export function getAnythingObjectQueryOptions(
  options?: Parameters<typeof client.anything.object.get>[0],
) {
  return {
    queryKey: getAnythingObjectQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.object.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingObject<
  TData = Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.object.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
          ReturnType<typeof getAnythingObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.object.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingObjectQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.object.get({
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

export function getAnythingMarkdownQueryKey() {
  return ['anything', '/anything/markdown'] as const
}

export function getAnythingMarkdownQueryOptions(
  options?: Parameters<typeof client.anything.markdown.get>[0],
) {
  return {
    queryKey: getAnythingMarkdownQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.markdown.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingMarkdown<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.markdown.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.markdown.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.markdown.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.markdown.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingMarkdownQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.markdown.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingMarkdownQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.markdown.get({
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

export function getAnythingArrayOfObjectsQueryKey() {
  return ['anything', '/anything/array-of-objects'] as const
}

export function getAnythingArrayOfObjectsQueryOptions(
  options?: Parameters<(typeof client.anything)['array-of-objects']['get']>[0],
) {
  return {
    queryKey: getAnythingArrayOfObjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything['array-of-objects'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingArrayOfObjects<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingArrayOfObjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['array-of-objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingArrayOfObjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything['array-of-objects'].get({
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

export function getAnythingPolymorphismQueryKey() {
  return ['anything', '/anything/polymorphism'] as const
}

export function getAnythingPolymorphismQueryOptions(
  options?: Parameters<typeof client.anything.polymorphism.get>[0],
) {
  return {
    queryKey: getAnythingPolymorphismQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.polymorphism.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingPolymorphism<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.polymorphism.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.polymorphism.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.polymorphism.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.polymorphism.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingPolymorphismQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.polymorphism.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingPolymorphismQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.polymorphism.get({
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

export function getAnythingRecursiveQueryKey() {
  return ['anything', '/anything/recursive'] as const
}

export function getAnythingRecursiveQueryOptions(
  options?: Parameters<typeof client.anything.recursive.get>[0],
) {
  return {
    queryKey: getAnythingRecursiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.recursive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingRecursive<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.recursive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.recursive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.recursive.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.recursive.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingRecursiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.recursive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingRecursiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.recursive.get({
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

export function getAnythingReturnsAsJsonButIsActuallyStringQueryKey() {
  return ['anything', '/anything/returns-as-json-but-is-actually-string'] as const
}

export function getAnythingReturnsAsJsonButIsActuallyStringQueryOptions(
  options?: Parameters<
    (typeof client.anything)['returns-as-json-but-is-actually-string']['get']
  >[0],
) {
  return {
    queryKey: getAnythingReturnsAsJsonButIsActuallyStringQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything['returns-as-json-but-is-actually-string'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingReturnsAsJsonButIsActuallyString<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['returns-as-json-but-is-actually-string']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.anything)['returns-as-json-but-is-actually-string']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.anything)['returns-as-json-but-is-actually-string']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.anything)['returns-as-json-but-is-actually-string']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingReturnsAsJsonButIsActuallyStringQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.anything)['returns-as-json-but-is-actually-string']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingReturnsAsJsonButIsActuallyStringQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything['returns-as-json-but-is-actually-string'].get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMultipleResponsesObjectQueryKey() {
  return ['multiple-responses', '/multiple-responses/object'] as const
}

export function getMultipleResponsesObjectQueryOptions(
  options?: Parameters<(typeof client)['multiple-responses']['object']['get']>[0],
) {
  return {
    queryKey: getMultipleResponsesObjectQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['multiple-responses'].object.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMultipleResponsesObject<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMultipleResponsesObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['multiple-responses']['object']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMultipleResponsesObjectQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['multiple-responses'].object.get({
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
