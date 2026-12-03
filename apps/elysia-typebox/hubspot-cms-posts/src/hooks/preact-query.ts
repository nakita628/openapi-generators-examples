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

export function getCmsKey() {
  return ['cms'] as const
}

export function getCmsBlogs202609AuthorsCursorQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors/cursor', keyArgs] as const
}

export function getCmsBlogs202609AuthorsCursorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609AuthorsCursorQueryKey>
  >({
    queryKey: getCmsBlogs202609AuthorsCursorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.cursor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609AuthorsCursor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609AuthorsCursorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609AuthorsCursorQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609AuthorsCursor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609AuthorsCursorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609AuthorsCursorQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsBlogs202609AuthorsCursorQueryQueryKey(
  options?: Parameters<
    (typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors/cursor/query', keyArgs] as const
}

export function getCmsBlogs202609AuthorsCursorQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609AuthorsCursorQueryQueryKey>
  >({
    queryKey: getCmsBlogs202609AuthorsCursorQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.cursor.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609AuthorsCursorQuery<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609AuthorsCursorQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609AuthorsCursorQueryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609AuthorsCursorQuery<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609AuthorsCursorQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609AuthorsCursorQueryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsBlogs202609PostsQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts', keyArgs] as const
}

export function getCmsBlogs202609PostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609PostsQueryKey>
  >({
    queryKey: getCmsBlogs202609PostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609Posts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsBlogs202609PostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609Posts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsBlogs202609PostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCmsBlogs202609PostsMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts', 'POST'] as const
}

export function getPostCmsBlogs202609PostsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609Posts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[0]
          options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609PostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCmsBlogs202609PostsBatchArchiveMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/batch/archive', 'POST'] as const
}

export function getPostCmsBlogs202609PostsBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>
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
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']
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
  const mutationDefaults = getPostCmsBlogs202609PostsBatchArchiveMutationOptions<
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

export function getPostCmsBlogs202609PostsBatchCreateMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/batch/create', 'POST'] as const
}

export function getPostCmsBlogs202609PostsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>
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
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']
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
  const mutationDefaults = getPostCmsBlogs202609PostsBatchCreateMutationOptions<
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

export function getPostCmsBlogs202609PostsBatchReadMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/batch/read', 'POST'] as const
}

export function getPostCmsBlogs202609PostsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>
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
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']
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
  const mutationDefaults = getPostCmsBlogs202609PostsBatchReadMutationOptions<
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

export function getPostCmsBlogs202609PostsBatchUpdateMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/batch/update', 'POST'] as const
}

export function getPostCmsBlogs202609PostsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>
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
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']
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
  const mutationDefaults = getPostCmsBlogs202609PostsBatchUpdateMutationOptions<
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

export function getPostCmsBlogs202609PostsCloneMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/clone', 'POST'] as const
}

export function getPostCmsBlogs202609PostsCloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsClone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[0]
          options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609PostsCloneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCmsBlogs202609PostsCursorQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/cursor', keyArgs] as const
}

export function getCmsBlogs202609PostsCursorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609PostsCursorQueryKey>
  >({
    queryKey: getCmsBlogs202609PostsCursorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.cursor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609PostsCursor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsCursorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsBlogs202609PostsCursorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609PostsCursor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsCursorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsBlogs202609PostsCursorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCmsBlogs202609PostsCursorQueryQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/cursor/query', keyArgs] as const
}

export function getCmsBlogs202609PostsCursorQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609PostsCursorQueryQueryKey>
  >({
    queryKey: getCmsBlogs202609PostsCursorQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.cursor.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609PostsCursorQuery<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsCursorQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609PostsCursorQueryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609PostsCursorQuery<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsCursorQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609PostsCursorQueryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsBlogs202609PostsMultiLanguageAttachToLangGroupMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/multi-language/attach-to-lang-group', 'POST'] as const
}

export function getPostCmsBlogs202609PostsMultiLanguageAttachToLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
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
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsMultiLanguageAttachToLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
        'attach-to-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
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
  const mutationDefaults = getPostCmsBlogs202609PostsMultiLanguageAttachToLangGroupMutationOptions<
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

export function getPostCmsBlogs202609PostsMultiLanguageCreateLanguageVariationMutationKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/posts/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function getPostCmsBlogs202609PostsMultiLanguageCreateLanguageVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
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
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsMultiLanguageCreateLanguageVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
        'create-language-variation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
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
    getPostCmsBlogs202609PostsMultiLanguageCreateLanguageVariationMutationOptions<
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

export function getPostCmsBlogs202609PostsMultiLanguageDetachFromLangGroupMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/multi-language/detach-from-lang-group', 'POST'] as const
}

export function getPostCmsBlogs202609PostsMultiLanguageDetachFromLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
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
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsMultiLanguageDetachFromLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
        'detach-from-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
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
    getPostCmsBlogs202609PostsMultiLanguageDetachFromLangGroupMutationOptions<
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

export function getPutCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/multi-language/set-new-lang-primary', 'PUT'] as const
}

export function getPutCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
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
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
        'set-new-lang-primary'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCmsBlogs202609PostsMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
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
  const mutationDefaults = getPutCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryMutationOptions<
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

export function getPostCmsBlogs202609PostsMultiLanguageUpdateLanguagesMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/multi-language/update-languages', 'POST'] as const
}

export function getPostCmsBlogs202609PostsMultiLanguageUpdateLanguagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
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
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsMultiLanguageUpdateLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
        'update-languages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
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
  const mutationDefaults = getPostCmsBlogs202609PostsMultiLanguageUpdateLanguagesMutationOptions<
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

export function getPostCmsBlogs202609PostsScheduleMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/schedule', 'POST'] as const
}

export function getPostCmsBlogs202609PostsScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[0]
          options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609PostsScheduleMutationOptions<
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

export function getCmsBlogs202609PostsObjectIdQueryKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}', params, keyArgs] as const
}

export function getCmsBlogs202609PostsObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609PostsObjectIdQueryKey>
  >({
    queryKey: getCmsBlogs202609PostsObjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609PostsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609PostsObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609PostsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609PostsObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCmsBlogs202609PostsObjectIdMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}', 'DELETE'] as const
}

export function getDeleteCmsBlogs202609PostsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsBlogs202609PostsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsBlogs202609PostsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']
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
  const mutationDefaults = getDeleteCmsBlogs202609PostsObjectIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCmsBlogs202609PostsObjectIdMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}', 'PATCH'] as const
}

export function getPatchCmsBlogs202609PostsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsBlogs202609PostsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsBlogs202609PostsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']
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
  const mutationDefaults = getPatchCmsBlogs202609PostsObjectIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCmsBlogs202609PostsObjectIdDraftQueryKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
) {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/draft', params] as const
}

export function getCmsBlogs202609PostsObjectIdDraftQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609PostsObjectIdDraftQueryKey>
  >({
    queryKey: getCmsBlogs202609PostsObjectIdDraftQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .draft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609PostsObjectIdDraft<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsObjectIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609PostsObjectIdDraftQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609PostsObjectIdDraft<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsObjectIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609PostsObjectIdDraftQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCmsBlogs202609PostsObjectIdDraftMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/draft', 'PATCH'] as const
}

export function getPatchCmsBlogs202609PostsObjectIdDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsBlogs202609PostsObjectIdDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .draft.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsBlogs202609PostsObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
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
  const mutationDefaults = getPatchCmsBlogs202609PostsObjectIdDraftMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCmsBlogs202609PostsObjectIdDraftPushLiveMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/draft/push-live', 'POST'] as const
}

export function getPostCmsBlogs202609PostsObjectIdDraftPushLiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsObjectIdDraftPushLiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .draft['push-live'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsObjectIdDraftPushLive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.blogs)['2026-09']['posts']
              >['draft']['push-live']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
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
  const mutationDefaults = getPostCmsBlogs202609PostsObjectIdDraftPushLiveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCmsBlogs202609PostsObjectIdDraftResetMutationKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/draft/reset', 'POST'] as const
}

export function getPostCmsBlogs202609PostsObjectIdDraftResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsObjectIdDraftResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .draft.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsObjectIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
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
  const mutationDefaults = getPostCmsBlogs202609PostsObjectIdDraftResetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCmsBlogs202609PostsObjectIdRevisionsQueryKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/revisions', params, keyArgs] as const
}

export function getCmsBlogs202609PostsObjectIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609PostsObjectIdRevisionsQueryKey>
  >({
    queryKey: getCmsBlogs202609PostsObjectIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609PostsObjectIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsObjectIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609PostsObjectIdRevisionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609PostsObjectIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsObjectIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609PostsObjectIdRevisionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsBlogs202609PostsObjectIdRevisionsRevisionIdQueryKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
) {
  return [
    'cms',
    '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function getCmsBlogs202609PostsObjectIdRevisionsRevisionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609PostsObjectIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getCmsBlogs202609PostsObjectIdRevisionsRevisionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609PostsObjectIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsObjectIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609PostsObjectIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609PostsObjectIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609PostsObjectIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609PostsObjectIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreMutationKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .revisions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
              >['restore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['restore']['post']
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
    getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreMutationOptions<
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

export function getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftMutationKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore-to-draft',
    'POST',
  ] as const
}

export function getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore-to-draft']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore-to-draft']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore-to-draft']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .posts(params)
        .revisions(params2)
        ['restore-to-draft'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
              >['restore-to-draft']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['restore-to-draft']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['restore-to-draft']['post']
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
    getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftMutationOptions<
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

export function getCmsBlogs202609TagsCursorQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/tags/cursor', keyArgs] as const
}

export function getCmsBlogs202609TagsCursorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609TagsCursorQueryKey>
  >({
    queryKey: getCmsBlogs202609TagsCursorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.cursor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609TagsCursor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609TagsCursorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsBlogs202609TagsCursorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609TagsCursor<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609TagsCursorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsBlogs202609TagsCursorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCmsBlogs202609TagsCursorQueryQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/tags/cursor/query', keyArgs] as const
}

export function getCmsBlogs202609TagsCursorQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609TagsCursorQueryQueryKey>
  >({
    queryKey: getCmsBlogs202609TagsCursorQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.cursor.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609TagsCursorQuery<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609TagsCursorQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609TagsCursorQueryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609TagsCursorQuery<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609TagsCursorQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609TagsCursorQueryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
