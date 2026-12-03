import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getAnythingArrayOfPrimitivesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.anything)['array-of-primitives']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingArrayOfPrimitivesQueryKey>
  >({
    queryKey: getAnythingArrayOfPrimitivesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything['array-of-primitives'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingArrayOfPrimitivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['array-of-primitives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingArrayOfPrimitivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingArrayOfPrimitives<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['array-of-primitives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingArrayOfPrimitivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['array-of-primitives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingArrayOfPrimitivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingObjectQueryKey() {
  return ['anything', '/anything/object'] as const
}

export function getAnythingObjectQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.object.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.object.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingObjectQueryKey>
  >({
    queryKey: getAnythingObjectQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.object.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingObject<
  TData = Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.object.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.object.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingObject<
  TData = Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.object.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.object.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.object.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingMarkdownQueryKey() {
  return ['anything', '/anything/markdown'] as const
}

export function getAnythingMarkdownQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.markdown.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.markdown.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.markdown.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.markdown.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingMarkdownQueryKey>
  >({
    queryKey: getAnythingMarkdownQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.markdown.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.markdown.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingMarkdownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.markdown.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingMarkdownQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingMarkdown<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.markdown.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.markdown.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.markdown.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingMarkdownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.markdown.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingMarkdownQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingArrayOfObjectsQueryKey() {
  return ['anything', '/anything/array-of-objects'] as const
}

export function getAnythingArrayOfObjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.anything)['array-of-objects']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingArrayOfObjectsQueryKey>
  >({
    queryKey: getAnythingArrayOfObjectsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything['array-of-objects'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingArrayOfObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['array-of-objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingArrayOfObjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingArrayOfObjects<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['array-of-objects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingArrayOfObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['array-of-objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingArrayOfObjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingPolymorphismQueryKey() {
  return ['anything', '/anything/polymorphism'] as const
}

export function getAnythingPolymorphismQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.polymorphism.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.polymorphism.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.polymorphism.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.polymorphism.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPolymorphismQueryKey>
  >({
    queryKey: getAnythingPolymorphismQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.polymorphism.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.polymorphism.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPolymorphismQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.polymorphism.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingPolymorphismQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingPolymorphism<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.polymorphism.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.polymorphism.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.polymorphism.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPolymorphismQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.polymorphism.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingPolymorphismQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingRecursiveQueryKey() {
  return ['anything', '/anything/recursive'] as const
}

export function getAnythingRecursiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.recursive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.recursive.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.recursive.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.recursive.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingRecursiveQueryKey>
  >({
    queryKey: getAnythingRecursiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.recursive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.recursive.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingRecursiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.recursive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingRecursiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingRecursive<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.recursive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.recursive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.recursive.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingRecursiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.recursive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingRecursiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingReturnsAsJsonButIsActuallyStringQueryKey() {
  return ['anything', '/anything/returns-as-json-but-is-actually-string'] as const
}

export function getAnythingReturnsAsJsonButIsActuallyStringQueryOptions<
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
  options?: Parameters<
    (typeof client.anything)['returns-as-json-but-is-actually-string']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.anything)['returns-as-json-but-is-actually-string']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingReturnsAsJsonButIsActuallyStringQueryKey>
  >({
    queryKey: getAnythingReturnsAsJsonButIsActuallyStringQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything['returns-as-json-but-is-actually-string'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.anything)['returns-as-json-but-is-actually-string']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingReturnsAsJsonButIsActuallyStringQueryKey>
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
      ...getAnythingReturnsAsJsonButIsActuallyStringQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnythingReturnsAsJsonButIsActuallyString<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.anything)['returns-as-json-but-is-actually-string']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingReturnsAsJsonButIsActuallyStringQueryKey>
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
  return useSuspenseQuery(
    {
      ...getAnythingReturnsAsJsonButIsActuallyStringQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMultipleResponsesObjectQueryKey() {
  return ['multiple-responses', '/multiple-responses/object'] as const
}

export function getMultipleResponsesObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['multiple-responses']['object']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMultipleResponsesObjectQueryKey>
  >({
    queryKey: getMultipleResponsesObjectQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['multiple-responses'].object.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMultipleResponsesObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['multiple-responses']['object']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMultipleResponsesObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMultipleResponsesObject<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['multiple-responses']['object']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMultipleResponsesObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['multiple-responses']['object']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMultipleResponsesObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
