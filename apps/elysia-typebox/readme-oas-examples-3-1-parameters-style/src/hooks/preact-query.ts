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

export function getAnythingKey() {
  return ['anything'] as const
}

export function getCookiesKey() {
  return ['cookies'] as const
}

export function getCookiesFormExplodedKey() {
  return ['cookies#formExploded'] as const
}

export function getCookiesFormNonExplodedKey() {
  return ['cookies#formNonExploded'] as const
}

export function getCookiesQueryKey() {
  return ['cookies', '/cookies'] as const
}

export function getCookiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(options?: Parameters<typeof client.cookies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesQueryKey>
  >({
    queryKey: getCookiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cookies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCookies<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCookiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCookies<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCookiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCookiesFormNonExplodedQueryKey() {
  return ['cookies#formNonExploded', '/cookies#formNonExploded'] as const
}

export function getCookiesFormNonExplodedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesFormNonExplodedQueryKey>
  >({
    queryKey: getCookiesFormNonExplodedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cookies#formNonExploded'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCookiesFormNonExploded<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesFormNonExplodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCookiesFormNonExplodedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCookiesFormNonExploded<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesFormNonExplodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCookiesFormNonExplodedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCookiesFormExplodedQueryKey() {
  return ['cookies#formExploded', '/cookies#formExploded'] as const
}

export function getCookiesFormExplodedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesFormExplodedQueryKey>
  >({
    queryKey: getCookiesFormExplodedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cookies#formExploded'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCookiesFormExploded<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesFormExplodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCookiesFormExplodedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCookiesFormExploded<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesFormExplodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCookiesFormExplodedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingHeadersQueryKey() {
  return ['anything', '/anything/headers'] as const
}

export function getAnythingHeadersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.headers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingHeadersQueryKey>
  >({
    queryKey: getAnythingHeadersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.headers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingHeadersSimpleQueryKey() {
  return ['anything', '/anything/headers/simple'] as const
}

export function getAnythingHeadersSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.headers.simple.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingHeadersSimpleQueryKey>
  >({
    queryKey: getAnythingHeadersSimpleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.headers.simple.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingHeadersSimple<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingHeadersSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.headers.simple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingHeadersSimpleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingHeadersSimple<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingHeadersSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.headers.simple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingHeadersSimpleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAnythingHeadersSimpleMutationKey() {
  return ['anything', '/anything/headers/simple', 'POST'] as const
}

export function getPostAnythingHeadersSimpleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.headers.simple.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.headers.simple.post>[0]
      options?: Parameters<typeof client.anything.headers.simple.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingHeadersSimpleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.headers.simple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingHeadersSimple<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.headers.simple.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.headers.simple.post>[0]
          options?: Parameters<typeof client.anything.headers.simple.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingHeadersSimpleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingPathPrimitiveArrayObjectQueryKey(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
) {
  return [
    'anything',
    '/anything/path/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnythingPathPrimitiveArrayObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPathPrimitiveArrayObjectQueryKey>
  >({
    queryKey: getAnythingPathPrimitiveArrayObjectQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything
        .path(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingPathPrimitiveArrayObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnythingPathPrimitiveArrayObjectQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnythingPathPrimitiveArrayObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnythingPathPrimitiveArrayObjectQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnythingPathMatrixPrimitiveArrayObjectQueryKey(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
) {
  return [
    'anything',
    '/anything/path/matrix/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnythingPathMatrixPrimitiveArrayObjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPathMatrixPrimitiveArrayObjectQueryKey>
  >({
    queryKey: getAnythingPathMatrixPrimitiveArrayObjectQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.path
        .matrix(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingPathMatrixPrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathMatrixPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnythingPathMatrixPrimitiveArrayObjectQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnythingPathMatrixPrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathMatrixPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnythingPathMatrixPrimitiveArrayObjectQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAnythingPathMatrixPrimitiveArrayObjectMutationKey() {
  return ['anything', '/anything/path/matrix/{primitive}/{array}/{object}', 'POST'] as const
}

export function getPostAnythingPathMatrixPrimitiveArrayObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingPathMatrixPrimitiveArrayObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.path
        .matrix(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingPathMatrixPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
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
  const mutationDefaults = getPostAnythingPathMatrixPrimitiveArrayObjectMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingPathLabelPrimitiveArrayObjectQueryKey(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
) {
  return [
    'anything',
    '/anything/path/label/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnythingPathLabelPrimitiveArrayObjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPathLabelPrimitiveArrayObjectQueryKey>
  >({
    queryKey: getAnythingPathLabelPrimitiveArrayObjectQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.path
        .label(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingPathLabelPrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathLabelPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnythingPathLabelPrimitiveArrayObjectQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnythingPathLabelPrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathLabelPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnythingPathLabelPrimitiveArrayObjectQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAnythingPathLabelPrimitiveArrayObjectMutationKey() {
  return ['anything', '/anything/path/label/{primitive}/{array}/{object}', 'POST'] as const
}

export function getPostAnythingPathLabelPrimitiveArrayObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingPathLabelPrimitiveArrayObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.path
        .label(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingPathLabelPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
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
  const mutationDefaults = getPostAnythingPathLabelPrimitiveArrayObjectMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingPathSimplePrimitiveArrayObjectQueryKey(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
) {
  return [
    'anything',
    '/anything/path/simple/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnythingPathSimplePrimitiveArrayObjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPathSimplePrimitiveArrayObjectQueryKey>
  >({
    queryKey: getAnythingPathSimplePrimitiveArrayObjectQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.path
        .simple(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingPathSimplePrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathSimplePrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnythingPathSimplePrimitiveArrayObjectQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnythingPathSimplePrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathSimplePrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnythingPathSimplePrimitiveArrayObjectQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAnythingPathSimplePrimitiveArrayObjectMutationKey() {
  return ['anything', '/anything/path/simple/{primitive}/{array}/{object}', 'POST'] as const
}

export function getPostAnythingPathSimplePrimitiveArrayObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingPathSimplePrimitiveArrayObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.path
        .simple(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingPathSimplePrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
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
  const mutationDefaults = getPostAnythingPathSimplePrimitiveArrayObjectMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingQueryQueryKey(
  options?: Parameters<typeof client.anything.query.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query', keyArgs] as const
}

export function getAnythingQueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryQueryKey>
  >({
    queryKey: getAnythingQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingQuery<
  TData = Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingQueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingQuery<
  TData = Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingQueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingQueryFormQueryKey(
  options?: Parameters<typeof client.anything.query.form.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/form', keyArgs] as const
}

export function getAnythingQueryFormQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.form.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.query.form.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.query.form.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryFormQueryKey>
  >({
    queryKey: getAnythingQueryFormQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.form.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingQueryForm<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.form.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.form.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryFormQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.form.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingQueryFormQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingQueryForm<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.form.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.form.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryFormQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.form.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingQueryFormQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAnythingQueryFormMutationKey() {
  return ['anything', '/anything/query/form', 'POST'] as const
}

export function getPostAnythingQueryFormMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.query.form.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.query.form.post>[0]
      options?: Parameters<typeof client.anything.query.form.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingQueryFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.query.form.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingQueryForm<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.form.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.query.form.post>[0]
          options?: Parameters<typeof client.anything.query.form.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingQueryFormMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingQuerySpaceDelimitedQueryKey(
  options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/spaceDelimited', keyArgs] as const
}

export function getAnythingQuerySpaceDelimitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQuerySpaceDelimitedQueryKey>
  >({
    queryKey: getAnythingQuerySpaceDelimitedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.spaceDelimited.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingQuerySpaceDelimited<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQuerySpaceDelimitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAnythingQuerySpaceDelimitedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAnythingQuerySpaceDelimited<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQuerySpaceDelimitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAnythingQuerySpaceDelimitedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAnythingQueryPipeDelimitedQueryKey(
  options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/pipeDelimited', keyArgs] as const
}

export function getAnythingQueryPipeDelimitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryPipeDelimitedQueryKey>
  >({
    queryKey: getAnythingQueryPipeDelimitedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.pipeDelimited.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingQueryPipeDelimited<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryPipeDelimitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingQueryPipeDelimitedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingQueryPipeDelimited<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryPipeDelimitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingQueryPipeDelimitedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnythingQueryDeepObjectQueryKey(
  options?: Parameters<typeof client.anything.query.deepObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/deepObject', keyArgs] as const
}

export function getAnythingQueryDeepObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.deepObject.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.query.deepObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryDeepObjectQueryKey>
  >({
    queryKey: getAnythingQueryDeepObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.deepObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingQueryDeepObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.deepObject.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryDeepObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.deepObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingQueryDeepObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingQueryDeepObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.deepObject.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryDeepObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.deepObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingQueryDeepObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAnythingFormDataMutationKey() {
  return ['anything', '/anything/form-data', 'POST'] as const
}

export function getPostAnythingFormDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingFormData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAnythingFormDataFormMutationKey() {
  return ['anything', '/anything/form-data/form', 'PUT'] as const
}

export function getPutAnythingFormDataFormMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['form']['put']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['form']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingFormDataFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].form.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnythingFormDataForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['form']['put']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['form']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnythingFormDataFormMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnythingFormDataFormMutationKey() {
  return ['anything', '/anything/form-data/form', 'POST'] as const
}

export function getPostAnythingFormDataFormMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['form']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['form']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].form.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingFormDataForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['form']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['form']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataFormMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnythingFormDataSpaceDelimitedMutationKey() {
  return ['anything', '/anything/form-data/spaceDelimited', 'POST'] as const
}

export function getPostAnythingFormDataSpaceDelimitedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataSpaceDelimitedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].spaceDelimited.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingFormDataSpaceDelimited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataSpaceDelimitedMutationOptions<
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

export function getPostAnythingFormDataPipeDelimitedMutationKey() {
  return ['anything', '/anything/form-data/pipeDelimited', 'POST'] as const
}

export function getPostAnythingFormDataPipeDelimitedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataPipeDelimitedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].pipeDelimited.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingFormDataPipeDelimited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataPipeDelimitedMutationOptions<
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

export function getAnythingFormDataDeepObjectQueryKey() {
  return ['anything', '/anything/form-data/deepObject'] as const
}

export function getAnythingFormDataDeepObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.anything)['form-data']['deepObject']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingFormDataDeepObjectQueryKey>
  >({
    queryKey: getAnythingFormDataDeepObjectQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything['form-data'].deepObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnythingFormDataDeepObject<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingFormDataDeepObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['form-data']['deepObject']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnythingFormDataDeepObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnythingFormDataDeepObject<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingFormDataDeepObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['form-data']['deepObject']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnythingFormDataDeepObjectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
