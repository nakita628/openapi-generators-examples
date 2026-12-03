import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getDumpsKey() {
  return ['dumps'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getIndexesKey() {
  return ['indexes'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getPostDumpsMutationKey() {
  return ['dumps', '/dumps', 'POST'] as const
}

export function getPostDumpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dumps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dumps.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.dumps.post>[0]
      options?: Parameters<typeof client.dumps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDumpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dumps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDumps<
  TError = Exclude<Awaited<ReturnType<typeof client.dumps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dumps.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.dumps.post>[0]
          options?: Parameters<typeof client.dumps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDumpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIndexesQueryKey(options?: Parameters<typeof client.indexes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes', keyArgs] as const
}

export function getIndexesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesQueryKey>
  >({
    queryKey: getIndexesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexes<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexes<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndexesMutationKey() {
  return ['indexes', '/indexes', 'POST'] as const
}

export function getPostIndexesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.post>[0]
      options?: Parameters<typeof client.indexes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexes<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.post>[0]
          options?: Parameters<typeof client.indexes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksQueryKey() {
  return ['indexes', '/indexes/books'] as const
}

export function getIndexesBooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.books.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.books.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksQueryKey>
  >({
    queryKey: getIndexesBooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooks<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.books.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesBooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesBooks<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.books.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesBooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteIndexesBooksMutationKey() {
  return ['indexes', '/indexes/books', 'DELETE'] as const
}

export function getDeleteIndexesBooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.books.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.indexes.books.delete>[0]
      options?: Parameters<typeof client.indexes.books.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooks<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.books.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.indexes.books.delete>[0]
          options?: Parameters<typeof client.indexes.books.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIndexesBooksMutationKey() {
  return ['indexes', '/indexes/books', 'PATCH'] as const
}

export function getPatchIndexesBooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.books.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.patch>[0]
      options?: Parameters<typeof client.indexes.books.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesBooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesBooks<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.books.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.patch>[0]
          options?: Parameters<typeof client.indexes.books.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesBooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksDocumentsQueryKey(
  options?: Parameters<typeof client.indexes.books.documents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/books/documents', keyArgs] as const
}

export function getIndexesBooksDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.books.documents.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.documents.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksDocumentsQueryKey>
  >({
    queryKey: getIndexesBooksDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksDocuments<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.documents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesBooksDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesBooksDocuments<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.documents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesBooksDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIndexesBooksDocumentsMutationKey() {
  return ['indexes', '/indexes/books/documents', 'PUT'] as const
}

export function getPutIndexesBooksDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.documents.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.documents.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.documents.put>[0]
      options?: Parameters<typeof client.indexes.books.documents.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.documents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.documents.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.documents.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.documents.put>[0]
          options?: Parameters<typeof client.indexes.books.documents.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIndexesBooksDocumentsMutationKey() {
  return ['indexes', '/indexes/books/documents', 'POST'] as const
}

export function getPostIndexesBooksDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.documents.post>[0]
      options?: Parameters<typeof client.indexes.books.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesBooksDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesBooksDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.documents.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.documents.post>[0]
          options?: Parameters<typeof client.indexes.books.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesBooksDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksDocumentsMutationKey() {
  return ['indexes', '/indexes/books/documents', 'DELETE'] as const
}

export function getDeleteIndexesBooksDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.documents.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.documents.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.indexes.books.documents.delete>[0]
      options?: Parameters<typeof client.indexes.books.documents.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.documents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.documents.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.documents.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.indexes.books.documents.delete>[0]
          options?: Parameters<typeof client.indexes.books.documents.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksDocuments1MutationKey() {
  return ['indexes', '/indexes/books/documents/1', 'DELETE'] as const
}

export function getDeleteIndexesBooksDocuments1MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['1']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.documents)['1']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.documents)['1']['delete']>[0]
      options?: Parameters<(typeof client.indexes.books.documents)['1']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksDocuments1MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.documents['1'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksDocuments1<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['1']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.documents)['1']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes.books.documents)['1']['delete']>[0]
          options?: Parameters<(typeof client.indexes.books.documents)['1']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksDocuments1MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksDocuments2QueryKey(
  options?: Parameters<(typeof client.indexes.books.documents)['2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/books/documents/2', keyArgs] as const
}

export function getIndexesBooksDocuments2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.documents)['2']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksDocuments2QueryKey>
  >({
    queryKey: getIndexesBooksDocuments2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.documents['2'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksDocuments2<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksDocuments2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.documents)['2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesBooksDocuments2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesBooksDocuments2<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.documents)['2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksDocuments2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.documents)['2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesBooksDocuments2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndexesBooksDocumentsDeleteBatchMutationKey() {
  return ['indexes', '/indexes/books/documents/delete-batch', 'POST'] as const
}

export function getPostIndexesBooksDocumentsDeleteBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['delete-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.documents)['delete-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.documents)['delete-batch']['post']>[0]
      options?: Parameters<(typeof client.indexes.books.documents)['delete-batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesBooksDocumentsDeleteBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.documents['delete-batch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesBooksDocumentsDeleteBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.documents)['delete-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.documents)['delete-batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes.books.documents)['delete-batch']['post']>[0]
          options?: Parameters<(typeof client.indexes.books.documents)['delete-batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesBooksDocumentsDeleteBatchMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSearchQueryKey(
  options?: Parameters<typeof client.indexes.books.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/books/search', keyArgs] as const
}

export function getIndexesBooksSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.search.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.books.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.books.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSearchQueryKey>
  >({
    queryKey: getIndexesBooksSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesBooksSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesBooksSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndexesBooksSearchMutationKey() {
  return ['indexes', '/indexes/books/search', 'POST'] as const
}

export function getPostIndexesBooksSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.books.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.search.post>[0]
      options?: Parameters<typeof client.indexes.books.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesBooksSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesBooksSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.search.post>[0]
          options?: Parameters<typeof client.indexes.books.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesBooksSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsQueryKey() {
  return ['indexes', '/indexes/books/settings'] as const
}

export function getIndexesBooksSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.books.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.books.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsQueryKey>
  >({
    queryKey: getIndexesBooksSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesBooksSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesBooksSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsMutationKey() {
  return ['indexes', '/indexes/books/settings', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.settings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.indexes.books.settings.delete>[0]
      options?: Parameters<typeof client.indexes.books.settings.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.settings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.indexes.books.settings.delete>[0]
          options?: Parameters<typeof client.indexes.books.settings.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIndexesBooksSettingsMutationKey() {
  return ['indexes', '/indexes/books/settings', 'PATCH'] as const
}

export function getPatchIndexesBooksSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.settings.patch>[0]
      options?: Parameters<typeof client.indexes.books.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesBooksSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesBooksSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.settings.patch>[0]
          options?: Parameters<typeof client.indexes.books.settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesBooksSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsDisplayedAttributesQueryKey() {
  return ['indexes', '/indexes/books/settings/displayed-attributes'] as const
}

export function getIndexesBooksSettingsDisplayedAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.settings)['displayed-attributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsDisplayedAttributesQueryKey>
  >({
    queryKey: getIndexesBooksSettingsDisplayedAttributesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings['displayed-attributes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsDisplayedAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsDisplayedAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['displayed-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsDisplayedAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsDisplayedAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsDisplayedAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['displayed-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsDisplayedAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesBooksSettingsDisplayedAttributesMutationKey() {
  return ['indexes', '/indexes/books/settings/displayed-attributes', 'PUT'] as const
}

export function getPutIndexesBooksSettingsDisplayedAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.settings)['displayed-attributes']['put']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['displayed-attributes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksSettingsDisplayedAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['displayed-attributes'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksSettingsDisplayedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes.books.settings)['displayed-attributes']['put']>[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['displayed-attributes']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksSettingsDisplayedAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsDisplayedAttributesMutationKey() {
  return ['indexes', '/indexes/books/settings/displayed-attributes', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsDisplayedAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.indexes.books.settings)['displayed-attributes']['delete']>[0]
      options?: Parameters<
        (typeof client.indexes.books.settings)['displayed-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsDisplayedAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['displayed-attributes'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsDisplayedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['displayed-attributes']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.indexes.books.settings)['displayed-attributes']['delete']
          >[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['displayed-attributes']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsDisplayedAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsDistinctAttributeQueryKey() {
  return ['indexes', '/indexes/books/settings/distinct-attribute'] as const
}

export function getIndexesBooksSettingsDistinctAttributeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.settings)['distinct-attribute']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsDistinctAttributeQueryKey>
  >({
    queryKey: getIndexesBooksSettingsDistinctAttributeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings['distinct-attribute'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsDistinctAttribute<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsDistinctAttributeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['distinct-attribute']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsDistinctAttributeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsDistinctAttribute<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsDistinctAttributeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['distinct-attribute']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsDistinctAttributeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesBooksSettingsDistinctAttributeMutationKey() {
  return ['indexes', '/indexes/books/settings/distinct-attribute', 'PUT'] as const
}

export function getPutIndexesBooksSettingsDistinctAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.settings)['distinct-attribute']['put']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['distinct-attribute']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksSettingsDistinctAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['distinct-attribute'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksSettingsDistinctAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes.books.settings)['distinct-attribute']['put']>[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['distinct-attribute']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksSettingsDistinctAttributeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsDistinctAttributeMutationKey() {
  return ['indexes', '/indexes/books/settings/distinct-attribute', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsDistinctAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.indexes.books.settings)['distinct-attribute']['delete']>[0]
      options?: Parameters<
        (typeof client.indexes.books.settings)['distinct-attribute']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsDistinctAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['distinct-attribute'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsDistinctAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['distinct-attribute']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.indexes.books.settings)['distinct-attribute']['delete']
          >[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['distinct-attribute']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsDistinctAttributeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsFacetingQueryKey() {
  return ['indexes', '/indexes/books/settings/faceting'] as const
}

export function getIndexesBooksSettingsFacetingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.indexes.books.settings.faceting.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsFacetingQueryKey>
  >({
    queryKey: getIndexesBooksSettingsFacetingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings.faceting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsFaceting<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsFacetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.settings.faceting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsFacetingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsFaceting<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.faceting.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsFacetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.settings.faceting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsFacetingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsFacetingMutationKey() {
  return ['indexes', '/indexes/books/settings/faceting', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsFacetingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.faceting.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.indexes.books.settings.faceting.delete>[0]
      options?: Parameters<typeof client.indexes.books.settings.faceting.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsFacetingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings.faceting.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsFaceting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.faceting.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.indexes.books.settings.faceting.delete>[0]
          options?: Parameters<typeof client.indexes.books.settings.faceting.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsFacetingMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIndexesBooksSettingsFacetingMutationKey() {
  return ['indexes', '/indexes/books/settings/faceting', 'PATCH'] as const
}

export function getPatchIndexesBooksSettingsFacetingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.faceting.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.settings.faceting.patch>[0]
      options?: Parameters<typeof client.indexes.books.settings.faceting.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesBooksSettingsFacetingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings.faceting.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesBooksSettingsFaceting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.faceting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.faceting.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.settings.faceting.patch>[0]
          options?: Parameters<typeof client.indexes.books.settings.faceting.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesBooksSettingsFacetingMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsFilterableAttributesQueryKey() {
  return ['indexes', '/indexes/books/settings/filterable-attributes'] as const
}

export function getIndexesBooksSettingsFilterableAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.settings)['filterable-attributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsFilterableAttributesQueryKey>
  >({
    queryKey: getIndexesBooksSettingsFilterableAttributesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings['filterable-attributes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsFilterableAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsFilterableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['filterable-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsFilterableAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsFilterableAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsFilterableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['filterable-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsFilterableAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesBooksSettingsFilterableAttributesMutationKey() {
  return ['indexes', '/indexes/books/settings/filterable-attributes', 'PUT'] as const
}

export function getPutIndexesBooksSettingsFilterableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.settings)['filterable-attributes']['put']>[0]
      options?: Parameters<
        (typeof client.indexes.books.settings)['filterable-attributes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksSettingsFilterableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['filterable-attributes'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksSettingsFilterableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.indexes.books.settings)['filterable-attributes']['put']
          >[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['filterable-attributes']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksSettingsFilterableAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsFilterableAttributesMutationKey() {
  return ['indexes', '/indexes/books/settings/filterable-attributes', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsFilterableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.indexes.books.settings)['filterable-attributes']['delete']
      >[0]
      options?: Parameters<
        (typeof client.indexes.books.settings)['filterable-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsFilterableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['filterable-attributes'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsFilterableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['filterable-attributes']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.indexes.books.settings)['filterable-attributes']['delete']
          >[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['filterable-attributes']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsFilterableAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsPaginationQueryKey() {
  return ['indexes', '/indexes/books/settings/pagination'] as const
}

export function getIndexesBooksSettingsPaginationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.indexes.books.settings.pagination.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsPaginationQueryKey>
  >({
    queryKey: getIndexesBooksSettingsPaginationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings.pagination.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsPagination<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsPaginationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.settings.pagination.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsPaginationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsPagination<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.pagination.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsPaginationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.settings.pagination.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsPaginationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsPaginationMutationKey() {
  return ['indexes', '/indexes/books/settings/pagination', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsPaginationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.pagination.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.indexes.books.settings.pagination.delete>[0]
      options?: Parameters<typeof client.indexes.books.settings.pagination.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsPaginationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings.pagination.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsPagination<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.pagination.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.indexes.books.settings.pagination.delete>[0]
          options?: Parameters<typeof client.indexes.books.settings.pagination.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsPaginationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIndexesBooksSettingsPaginationMutationKey() {
  return ['indexes', '/indexes/books/settings/pagination', 'PATCH'] as const
}

export function getPatchIndexesBooksSettingsPaginationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.pagination.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.settings.pagination.patch>[0]
      options?: Parameters<typeof client.indexes.books.settings.pagination.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesBooksSettingsPaginationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings.pagination.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesBooksSettingsPagination<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.pagination.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.pagination.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.settings.pagination.patch>[0]
          options?: Parameters<typeof client.indexes.books.settings.pagination.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesBooksSettingsPaginationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsRankingRulesQueryKey() {
  return ['indexes', '/indexes/books/settings/ranking-rules'] as const
}

export function getIndexesBooksSettingsRankingRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsRankingRulesQueryKey>
  >({
    queryKey: getIndexesBooksSettingsRankingRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings['ranking-rules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsRankingRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsRankingRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsRankingRulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsRankingRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsRankingRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsRankingRulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesBooksSettingsRankingRulesMutationKey() {
  return ['indexes', '/indexes/books/settings/ranking-rules', 'PUT'] as const
}

export function getPutIndexesBooksSettingsRankingRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['put']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksSettingsRankingRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['ranking-rules'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksSettingsRankingRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['put']>[0]
          options?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksSettingsRankingRulesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsRankingRulesMutationKey() {
  return ['indexes', '/indexes/books/settings/ranking-rules', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsRankingRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['delete']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsRankingRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['ranking-rules'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsRankingRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['ranking-rules']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['delete']>[0]
          options?: Parameters<(typeof client.indexes.books.settings)['ranking-rules']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsRankingRulesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsSearchableAttributesQueryKey() {
  return ['indexes', '/indexes/books/settings/searchable-attributes'] as const
}

export function getIndexesBooksSettingsSearchableAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.settings)['searchable-attributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsSearchableAttributesQueryKey>
  >({
    queryKey: getIndexesBooksSettingsSearchableAttributesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings['searchable-attributes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsSearchableAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsSearchableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['searchable-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsSearchableAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsSearchableAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsSearchableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['searchable-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsSearchableAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesBooksSettingsSearchableAttributesMutationKey() {
  return ['indexes', '/indexes/books/settings/searchable-attributes', 'PUT'] as const
}

export function getPutIndexesBooksSettingsSearchableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.settings)['searchable-attributes']['put']>[0]
      options?: Parameters<
        (typeof client.indexes.books.settings)['searchable-attributes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksSettingsSearchableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['searchable-attributes'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksSettingsSearchableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.indexes.books.settings)['searchable-attributes']['put']
          >[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['searchable-attributes']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksSettingsSearchableAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsSearchableAttributesMutationKey() {
  return ['indexes', '/indexes/books/settings/searchable-attributes', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsSearchableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.indexes.books.settings)['searchable-attributes']['delete']
      >[0]
      options?: Parameters<
        (typeof client.indexes.books.settings)['searchable-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsSearchableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['searchable-attributes'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsSearchableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['searchable-attributes']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.indexes.books.settings)['searchable-attributes']['delete']
          >[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['searchable-attributes']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsSearchableAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsSortableAttributesQueryKey() {
  return ['indexes', '/indexes/books/settings/sortable-attributes'] as const
}

export function getIndexesBooksSettingsSortableAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.settings)['sortable-attributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsSortableAttributesQueryKey>
  >({
    queryKey: getIndexesBooksSettingsSortableAttributesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings['sortable-attributes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsSortableAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsSortableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['sortable-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsSortableAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsSortableAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsSortableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['sortable-attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsSortableAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesBooksSettingsSortableAttributesMutationKey() {
  return ['indexes', '/indexes/books/settings/sortable-attributes', 'PUT'] as const
}

export function getPutIndexesBooksSettingsSortableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.settings)['sortable-attributes']['put']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['sortable-attributes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksSettingsSortableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['sortable-attributes'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksSettingsSortableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes.books.settings)['sortable-attributes']['put']>[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['sortable-attributes']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksSettingsSortableAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsSortableAttributesMutationKey() {
  return ['indexes', '/indexes/books/settings/sortable-attributes', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsSortableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.indexes.books.settings)['sortable-attributes']['delete']>[0]
      options?: Parameters<
        (typeof client.indexes.books.settings)['sortable-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsSortableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['sortable-attributes'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsSortableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.indexes.books.settings)['sortable-attributes']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.indexes.books.settings)['sortable-attributes']['delete']
          >[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['sortable-attributes']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsSortableAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsStopWordsQueryKey() {
  return ['indexes', '/indexes/books/settings/stop-words'] as const
}

export function getIndexesBooksSettingsStopWordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.settings)['stop-words']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsStopWordsQueryKey>
  >({
    queryKey: getIndexesBooksSettingsStopWordsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings['stop-words'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsStopWords<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsStopWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['stop-words']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsStopWordsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsStopWords<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsStopWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['stop-words']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsStopWordsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesBooksSettingsStopWordsMutationKey() {
  return ['indexes', '/indexes/books/settings/stop-words', 'PUT'] as const
}

export function getPutIndexesBooksSettingsStopWordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.settings)['stop-words']['put']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['stop-words']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksSettingsStopWordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['stop-words'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksSettingsStopWords<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes.books.settings)['stop-words']['put']>[0]
          options?: Parameters<(typeof client.indexes.books.settings)['stop-words']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksSettingsStopWordsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsStopWordsMutationKey() {
  return ['indexes', '/indexes/books/settings/stop-words', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsStopWordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.indexes.books.settings)['stop-words']['delete']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['stop-words']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsStopWordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['stop-words'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsStopWords<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['stop-words']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.indexes.books.settings)['stop-words']['delete']>[0]
          options?: Parameters<(typeof client.indexes.books.settings)['stop-words']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsStopWordsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsSynonymsQueryKey() {
  return ['indexes', '/indexes/books/settings/synonyms'] as const
}

export function getIndexesBooksSettingsSynonymsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.indexes.books.settings.synonyms.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsSynonymsQueryKey>
  >({
    queryKey: getIndexesBooksSettingsSynonymsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings.synonyms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsSynonyms<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsSynonymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.settings.synonyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsSynonymsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsSynonyms<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsSynonymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.settings.synonyms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsSynonymsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesBooksSettingsSynonymsMutationKey() {
  return ['indexes', '/indexes/books/settings/synonyms', 'PUT'] as const
}

export function getPutIndexesBooksSettingsSynonymsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.settings.synonyms.put>[0]
      options?: Parameters<typeof client.indexes.books.settings.synonyms.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesBooksSettingsSynonymsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings.synonyms.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesBooksSettingsSynonyms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.settings.synonyms.put>[0]
          options?: Parameters<typeof client.indexes.books.settings.synonyms.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesBooksSettingsSynonymsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsSynonymsMutationKey() {
  return ['indexes', '/indexes/books/settings/synonyms', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsSynonymsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.books.settings.synonyms.delete>[0]
      options?: Parameters<typeof client.indexes.books.settings.synonyms.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsSynonymsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings.synonyms.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsSynonyms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.settings.synonyms.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.books.settings.synonyms.delete>[0]
          options?: Parameters<typeof client.indexes.books.settings.synonyms.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsSynonymsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksSettingsTypoToleranceQueryKey() {
  return ['indexes', '/indexes/books/settings/typo-tolerance'] as const
}

export function getIndexesBooksSettingsTypoToleranceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksSettingsTypoToleranceQueryKey>
  >({
    queryKey: getIndexesBooksSettingsTypoToleranceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.settings['typo-tolerance'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksSettingsTypoTolerance<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsTypoToleranceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesBooksSettingsTypoToleranceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesBooksSettingsTypoTolerance<
  TData = Extract<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksSettingsTypoToleranceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesBooksSettingsTypoToleranceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesBooksSettingsTypoToleranceMutationKey() {
  return ['indexes', '/indexes/books/settings/typo-tolerance', 'DELETE'] as const
}

export function getDeleteIndexesBooksSettingsTypoToleranceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['delete']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesBooksSettingsTypoToleranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['typo-tolerance'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesBooksSettingsTypoTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['delete']>[0]
          options?: Parameters<
            (typeof client.indexes.books.settings)['typo-tolerance']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesBooksSettingsTypoToleranceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIndexesBooksSettingsTypoToleranceMutationKey() {
  return ['indexes', '/indexes/books/settings/typo-tolerance', 'PATCH'] as const
}

export function getPatchIndexesBooksSettingsTypoToleranceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['patch']>[0]
      options?: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesBooksSettingsTypoToleranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.books.settings['typo-tolerance'].patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesBooksSettingsTypoTolerance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes.books.settings)['typo-tolerance']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['patch']>[0]
          options?: Parameters<(typeof client.indexes.books.settings)['typo-tolerance']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesBooksSettingsTypoToleranceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesBooksStatsQueryKey() {
  return ['indexes', '/indexes/books/stats'] as const
}

export function getIndexesBooksStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.books.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.books.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesBooksStatsQueryKey>
  >({
    queryKey: getIndexesBooksStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.books.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesBooksStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesBooksStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesBooksStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.indexes.books.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.books.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.indexes.books.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesBooksStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.books.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesBooksStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndexesSwapIndexesMutationKey() {
  return ['indexes', '/indexes/swap-indexes', 'POST'] as const
}

export function getPostIndexesSwapIndexesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes)['swap-indexes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes)['swap-indexes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes)['swap-indexes']['post']>[0]
      options?: Parameters<(typeof client.indexes)['swap-indexes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesSwapIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes['swap-indexes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesSwapIndexes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes)['swap-indexes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes)['swap-indexes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes)['swap-indexes']['post']>[0]
          options?: Parameters<(typeof client.indexes)['swap-indexes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesSwapIndexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysQueryKey(options?: Parameters<typeof client.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys', keyArgs] as const
}

export function getKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysQueryKey>
  >({
    queryKey: getKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKeysMutationKey() {
  return ['keys', '/keys', 'POST'] as const
}

export function getPostKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.keys.post>[0]
      options?: Parameters<typeof client.keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.keys.post>[0]
          options?: Parameters<typeof client.keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705QueryKey() {
  return [
    'keys',
    '/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705',
  ] as const
}

export function getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705QueryKey
    >
  >({
    queryKey:
      getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get(
          { ...options, fetch: { ...options?.fetch, signal } },
        )
      if (error) throw error
      return data
    },
  })
}

export function useKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705<
  TData = Extract<
    Awaited<
      ReturnType<
        typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705QueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705QueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705<
  TData = Extract<
    Awaited<
      ReturnType<
        typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705QueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.keys.L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705QueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bMutationKey() {
  return [
    'keys',
    '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    'DELETE',
  ] as const
}

export function getDeleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        typeof client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          typeof client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        typeof client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete
      >[0]
      options?: Parameters<
        typeof client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete(
          body,
          options,
        )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b<
  TError = Exclude<
    Awaited<
      ReturnType<
        typeof client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              typeof client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            typeof client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete
          >[0]
          options?: Parameters<
            typeof client.keys.kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b.delete
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5bMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddMutationKey() {
  return [
    'keys',
    '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    'PATCH',
  ] as const
}

export function getPatchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        typeof client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          typeof client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        typeof client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch
      >[0]
      options?: Parameters<
        typeof client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch(
          body,
          options,
        )
      if (error) throw error
      return data
    },
  })
}

export function usePatchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd<
  TError = Exclude<
    Awaited<
      ReturnType<
        typeof client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              typeof client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch
          >[0]
          options?: Parameters<
            typeof client.keys.wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd.patch
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2ddMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatsQueryKey() {
  return ['stats', '/stats'] as const
}

export function getStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsQueryKey>
  >({
    queryKey: getStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTasksQueryKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function getTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksQueryKey>
  >({
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTasksMutationKey() {
  return ['tasks', '/tasks', 'DELETE'] as const
}

export function getDeleteTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tasks.delete>[0]
      options?: Parameters<typeof client.tasks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.tasks.delete>[0]
          options?: Parameters<typeof client.tasks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasks0QueryKey() {
  return ['tasks', '/tasks/0'] as const
}

export function getTasks0QueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.tasks)['0']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasks0QueryKey>
  >({
    queryKey: getTasks0QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tasks['0'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTasks0<
  TData = Extract<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasks0QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tasks)['0']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasks0QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasks0<
  TData = Extract<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.tasks)['0']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasks0QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tasks)['0']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasks0QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksCancelMutationKey() {
  return ['tasks', '/tasks/cancel', 'POST'] as const
}

export function getPostTasksCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tasks.cancel.post>[0]
      options?: Parameters<typeof client.tasks.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.cancel.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.tasks.cancel.post>[0]
          options?: Parameters<typeof client.tasks.cancel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
