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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3BlogsByurlQueryKey(options: Parameters<typeof client.v3.blogs.byurl.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/byurl', keyArgs] as const
}

export function getV3BlogsByurlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>['error'], null>,
>(options: Parameters<typeof client.v3.blogs.byurl.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsByurlQueryKey>
  >({
    queryKey: getV3BlogsByurlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.blogs.byurl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsByurl<
  TData = Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsByurlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.blogs.byurl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV3BlogsByurlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3BlogsByurl<
  TData = Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsByurlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.blogs.byurl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV3BlogsByurlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3BlogsBlogIdQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}', params, keyArgs] as const
}

export function getV3BlogsBlogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdQueryKey>
  >({
    queryKey: getV3BlogsBlogIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3BlogsBlogIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3BlogsBlogIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3BlogsBlogIdCommentsQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/comments', params, keyArgs] as const
}

export function getV3BlogsBlogIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdCommentsQueryKey>
  >({
    queryKey: getV3BlogsBlogIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3BlogsBlogIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3BlogsBlogIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPagesQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/pages', params, keyArgs] as const
}

export function getV3BlogsBlogIdPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPagesQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3BlogsBlogIdPagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3BlogsBlogIdPagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3BlogsBlogIdPagesMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/pages', 'POST'] as const
}

export function getPostV3BlogsBlogIdPagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.blogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.blogs(params).pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3BlogsBlogIdPagesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPagesPageIdQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}', params, params2, keyArgs] as const
}

export function getV3BlogsBlogIdPagesPageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPagesPageIdQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPagesPageIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .pages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPagesPageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPagesPageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3BlogsBlogIdPagesPageIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdPagesPageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPagesPageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3BlogsBlogIdPagesPageIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV3BlogsBlogIdPagesPageIdMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}', 'PUT'] as const
}

export function getPutV3BlogsBlogIdPagesPageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3BlogsBlogIdPagesPageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.blogs(params).pages(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3BlogsBlogIdPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV3BlogsBlogIdPagesPageIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3BlogsBlogIdPagesPageIdMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}', 'DELETE'] as const
}

export function getDeleteV3BlogsBlogIdPagesPageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3BlogsBlogIdPagesPageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.blogs(params).pages(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3BlogsBlogIdPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3BlogsBlogIdPagesPageIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV3BlogsBlogIdPagesPageIdMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}', 'PATCH'] as const
}

export function getPatchV3BlogsBlogIdPagesPageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3BlogsBlogIdPagesPageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.blogs(params).pages(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3BlogsBlogIdPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3BlogsBlogIdPagesPageIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3BlogsBlogIdPagesPageIdPublishMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}/publish', 'POST'] as const
}

export function getPostV3BlogsBlogIdPagesPageIdPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPagesPageIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .pages(params2)
        .publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPagesPageIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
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
  const mutationDefaults = getPostV3BlogsBlogIdPagesPageIdPublishMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3BlogsBlogIdPagesPageIdRevertMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}/revert', 'POST'] as const
}

export function getPostV3BlogsBlogIdPagesPageIdRevertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPagesPageIdRevertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .pages(params2)
        .revert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPagesPageIdRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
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
  const mutationDefaults = getPostV3BlogsBlogIdPagesPageIdRevertMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPageviewsQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/pageviews', params, keyArgs] as const
}

export function getV3BlogsBlogIdPageviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPageviewsQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPageviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .pageviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPageviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPageviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3BlogsBlogIdPageviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdPageviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPageviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3BlogsBlogIdPageviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts', params, keyArgs] as const
}

export function getV3BlogsBlogIdPostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPostsQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPostsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3BlogsBlogIdPostsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdPosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3BlogsBlogIdPostsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3BlogsBlogIdPostsMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts', 'POST'] as const
}

export function getPostV3BlogsBlogIdPostsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3.blogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.blogs(params).posts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPosts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3BlogsBlogIdPostsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsBypathQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/bypath', params, keyArgs] as const
}

export function getV3BlogsBlogIdPostsBypathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPostsBypathQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPostsBypathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts.bypath.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPostsBypath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsBypathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV3BlogsBlogIdPostsBypathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdPostsBypath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsBypathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV3BlogsBlogIdPostsBypathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsSearchQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/search', params, keyArgs] as const
}

export function getV3BlogsBlogIdPostsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPostsSearchQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPostsSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts.search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPostsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV3BlogsBlogIdPostsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdPostsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV3BlogsBlogIdPostsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsPostIdQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}', params, params2, keyArgs] as const
}

export function getV3BlogsBlogIdPostsPostIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPostsPostIdQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPostsPostIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPostsPostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsPostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3BlogsBlogIdPostsPostIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdPostsPostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsPostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3BlogsBlogIdPostsPostIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV3BlogsBlogIdPostsPostIdMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}', 'PUT'] as const
}

export function getPutV3BlogsBlogIdPostsPostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV3BlogsBlogIdPostsPostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.blogs(params).posts(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV3BlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV3BlogsBlogIdPostsPostIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3BlogsBlogIdPostsPostIdMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}', 'DELETE'] as const
}

export function getDeleteV3BlogsBlogIdPostsPostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3BlogsBlogIdPostsPostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.blogs(params).posts(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3BlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3BlogsBlogIdPostsPostIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV3BlogsBlogIdPostsPostIdMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}', 'PATCH'] as const
}

export function getPatchV3BlogsBlogIdPostsPostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3BlogsBlogIdPostsPostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.blogs(params).posts(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3BlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3BlogsBlogIdPostsPostIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsPostIdCommentsQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/comments', params, params2, keyArgs] as const
}

export function getV3BlogsBlogIdPostsPostIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPostsPostIdCommentsQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPostsPostIdCommentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPostsPostIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsPostIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3BlogsBlogIdPostsPostIdCommentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3BlogsBlogIdPostsPostIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsPostIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3BlogsBlogIdPostsPostIdCommentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey>
  >({
    queryKey: getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .comments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3BlogsBlogIdPostsPostIdCommentsCommentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryOptions<TData, TError>(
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

export function useSuspenseV3BlogsBlogIdPostsPostIdCommentsCommentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryOptions<TData, TError>(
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

export function getDeleteV3BlogsBlogIdPostsPostIdCommentsCommentIdMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteV3BlogsBlogIdPostsPostIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3BlogsBlogIdPostsPostIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .comments(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3BlogsBlogIdPostsPostIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['delete']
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
  const mutationDefaults = getDeleteV3BlogsBlogIdPostsPostIdCommentsCommentIdMutationOptions<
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

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/approve', 'POST'] as const
}

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['approve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['approve']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['approve']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['approve']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .comments(params3)
        .approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPostsPostIdCommentsCommentIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['approve']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['approve']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['approve']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['approve']['post']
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
  const mutationDefaults = getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveMutationOptions<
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

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentMutationKey() {
  return [
    'v3',
    '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/removecontent',
    'POST',
  ] as const
}

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['removecontent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['removecontent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['removecontent']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['removecontent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .comments(params3)
        .removecontent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['removecontent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['removecontent']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['removecontent']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['removecontent']['post']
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
    getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentMutationOptions<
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

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/spam', 'POST'] as const
}

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['spam']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['spam']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['spam']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['spam']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .comments(params3)
        .spam.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPostsPostIdCommentsCommentIdSpam<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['spam']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['spam']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['spam']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['spam']['post']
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
  const mutationDefaults = getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamMutationOptions<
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

export function getPostV3BlogsBlogIdPostsPostIdPublishMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/publish', 'POST'] as const
}

export function getPostV3BlogsBlogIdPostsPostIdPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPostsPostIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPostsPostIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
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
  const mutationDefaults = getPostV3BlogsBlogIdPostsPostIdPublishMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3BlogsBlogIdPostsPostIdRevertMutationKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/revert', 'POST'] as const
}

export function getPostV3BlogsBlogIdPostsPostIdRevertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BlogsBlogIdPostsPostIdRevertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .blogs(params)
        .posts(params2)
        .revert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3BlogsBlogIdPostsPostIdRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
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
  const mutationDefaults = getPostV3BlogsBlogIdPostsPostIdRevertMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3UsersUserIdQueryKey(params: Parameters<typeof client.v3.users>[0]) {
  return ['v3', '/v3/users/{userId}', params] as const
}

export function getV3UsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: Parameters<ReturnType<typeof client.v3.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3UsersUserIdQueryKey>
  >({
    queryKey: getV3UsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3UsersUserIdBlogsQueryKey(
  params: Parameters<typeof client.v3.users>[0],
  options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/users/{userId}/blogs', params, keyArgs] as const
}

export function getV3UsersUserIdBlogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3UsersUserIdBlogsQueryKey>
  >({
    queryKey: getV3UsersUserIdBlogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .users(params)
        .blogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3UsersUserIdBlogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdBlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3UsersUserIdBlogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3UsersUserIdBlogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdBlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3UsersUserIdBlogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3UsersUserIdBlogsBlogIdQueryKey(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/users/{userId}/blogs/{blogId}', params, params2, keyArgs] as const
}

export function getV3UsersUserIdBlogsBlogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3UsersUserIdBlogsBlogIdQueryKey>
  >({
    queryKey: getV3UsersUserIdBlogsBlogIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .users(params)
        .blogs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3UsersUserIdBlogsBlogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdBlogsBlogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3UsersUserIdBlogsBlogIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3UsersUserIdBlogsBlogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdBlogsBlogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3UsersUserIdBlogsBlogIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3UsersUserIdBlogsBlogIdPostsQueryKey(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/users/{userId}/blogs/{blogId}/posts', params, params2, keyArgs] as const
}

export function getV3UsersUserIdBlogsBlogIdPostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3UsersUserIdBlogsBlogIdPostsQueryKey>
  >({
    queryKey: getV3UsersUserIdBlogsBlogIdPostsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .users(params)
        .blogs(params2)
        .posts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3UsersUserIdBlogsBlogIdPosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdBlogsBlogIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3UsersUserIdBlogsBlogIdPostsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3UsersUserIdBlogsBlogIdPosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdBlogsBlogIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3UsersUserIdBlogsBlogIdPostsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/users/{userId}/blogs/{blogId}/posts/{postId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV3UsersUserIdBlogsBlogIdPostsPostIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey>
  >({
    queryKey: getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .users(params)
        .blogs(params2)
        .posts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3UsersUserIdBlogsBlogIdPostsPostId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3UsersUserIdBlogsBlogIdPostsPostIdQueryOptions<TData, TError>(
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

export function useSuspenseV3UsersUserIdBlogsBlogIdPostsPostId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3UsersUserIdBlogsBlogIdPostsPostIdQueryOptions<TData, TError>(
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
