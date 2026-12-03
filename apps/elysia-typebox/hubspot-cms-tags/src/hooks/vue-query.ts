import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCmsBlogs202609AuthorsCursorQueryOptions(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>[0],
) {
  return {
    queryKey: getCmsBlogs202609AuthorsCursorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.cursor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsBlogs202609AuthorsCursorQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCmsBlogs202609AuthorsCursorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.cursor.get({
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

export function getCmsBlogs202609AuthorsCursorQueryQueryKey(
  options?: Parameters<
    (typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors/cursor/query', keyArgs] as const
}

export function getCmsBlogs202609AuthorsCursorQueryQueryOptions(
  options?: Parameters<
    (typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']
  >[0],
) {
  return {
    queryKey: getCmsBlogs202609AuthorsCursorQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.cursor.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsBlogs202609AuthorsCursorQueryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCmsBlogs202609AuthorsCursorQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.cursor.query.get({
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

export function getCmsBlogs202609PostsCursorQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/cursor', keyArgs] as const
}

export function getCmsBlogs202609PostsCursorQueryOptions(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0],
) {
  return {
    queryKey: getCmsBlogs202609PostsCursorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.cursor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsBlogs202609PostsCursorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCmsBlogs202609PostsCursorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.cursor.get({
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

export function getCmsBlogs202609PostsCursorQueryQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/cursor/query', keyArgs] as const
}

export function getCmsBlogs202609PostsCursorQueryQueryOptions(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0],
) {
  return {
    queryKey: getCmsBlogs202609PostsCursorQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.blogs['2026-09'].posts.cursor.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsBlogs202609PostsCursorQueryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCmsBlogs202609PostsCursorQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.cursor.query.get({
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

export function getCmsBlogs202609TagsQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/tags', keyArgs] as const
}

export function getCmsBlogs202609TagsQueryOptions(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['get']>[0],
) {
  return {
    queryKey: getCmsBlogs202609TagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCmsBlogs202609Tags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsBlogs202609TagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCmsBlogs202609TagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.blogs['2026-09'].tags.get({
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

export function getPostCmsBlogs202609TagsMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags', 'POST'] as const
}

export function getPostCmsBlogs202609TagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609Tags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['post']>[0]
            options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609TagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCmsBlogs202609TagsBatchArchiveMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/batch/archive', 'POST'] as const
}

export function getPostCmsBlogs202609TagsBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['batch']['archive']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609TagsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['archive']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['batch']['archive']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609TagsBatchArchiveMutationOptions<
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

export function getPostCmsBlogs202609TagsBatchCreateMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/batch/create', 'POST'] as const
}

export function getPostCmsBlogs202609TagsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['batch']['create']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609TagsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['create']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['batch']['create']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609TagsBatchCreateMutationOptions<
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

export function getPostCmsBlogs202609TagsBatchReadMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/batch/read', 'POST'] as const
}

export function getPostCmsBlogs202609TagsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['batch']['read']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['batch']['read']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609TagsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['read']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['batch']['read']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609TagsBatchReadMutationOptions<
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

export function getPostCmsBlogs202609TagsBatchUpdateMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/batch/update', 'POST'] as const
}

export function getPostCmsBlogs202609TagsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['batch']['update']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609TagsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['batch']['update']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['batch']['update']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609TagsBatchUpdateMutationOptions<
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

export function getCmsBlogs202609TagsCursorQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/tags/cursor', keyArgs] as const
}

export function getCmsBlogs202609TagsCursorQueryOptions(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0],
) {
  return {
    queryKey: getCmsBlogs202609TagsCursorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.cursor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsBlogs202609TagsCursorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCmsBlogs202609TagsCursorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.blogs['2026-09'].tags.cursor.get({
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

export function getCmsBlogs202609TagsCursorQueryQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/tags/cursor/query', keyArgs] as const
}

export function getCmsBlogs202609TagsCursorQueryQueryOptions(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0],
) {
  return {
    queryKey: getCmsBlogs202609TagsCursorQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags.cursor.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsBlogs202609TagsCursorQueryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCmsBlogs202609TagsCursorQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.blogs['2026-09'].tags.cursor.query.get({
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

export function getPostCmsBlogs202609TagsMultiLanguageAttachToLangGroupMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group', 'POST'] as const
}

export function getPostCmsBlogs202609TagsMultiLanguageAttachToLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['attach-to-lang-group']['post']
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
          (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['attach-to-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsMultiLanguageAttachToLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags['multi-language'][
        'attach-to-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609TagsMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['attach-to-lang-group']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['attach-to-lang-group']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['attach-to-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['attach-to-lang-group']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609TagsMultiLanguageAttachToLangGroupMutationOptions<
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

export function getPostCmsBlogs202609TagsMultiLanguageCreateLanguageVariationMutationKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/tags/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function getPostCmsBlogs202609TagsMultiLanguageCreateLanguageVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['create-language-variation']['post']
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
          (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['create-language-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsMultiLanguageCreateLanguageVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags['multi-language'][
        'create-language-variation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609TagsMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['create-language-variation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['create-language-variation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['create-language-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['create-language-variation']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCmsBlogs202609TagsMultiLanguageCreateLanguageVariationMutationOptions<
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

export function getPostCmsBlogs202609TagsMultiLanguageDetachFromLangGroupMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group', 'POST'] as const
}

export function getPostCmsBlogs202609TagsMultiLanguageDetachFromLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['detach-from-lang-group']['post']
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
          (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['detach-from-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsMultiLanguageDetachFromLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags['multi-language'][
        'detach-from-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609TagsMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['detach-from-lang-group']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['detach-from-lang-group']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['detach-from-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['detach-from-lang-group']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609TagsMultiLanguageDetachFromLangGroupMutationOptions<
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

export function getPutCmsBlogs202609TagsMultiLanguageSetNewLangPrimaryMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary', 'PUT'] as const
}

export function getPutCmsBlogs202609TagsMultiLanguageSetNewLangPrimaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['set-new-lang-primary']['put']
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
          (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['set-new-lang-primary']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsBlogs202609TagsMultiLanguageSetNewLangPrimaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags['multi-language'][
        'set-new-lang-primary'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCmsBlogs202609TagsMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['set-new-lang-primary']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['set-new-lang-primary']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['set-new-lang-primary']['put']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['set-new-lang-primary']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCmsBlogs202609TagsMultiLanguageSetNewLangPrimaryMutationOptions<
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

export function getPostCmsBlogs202609TagsMultiLanguageUpdateLanguagesMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/multi-language/update-languages', 'POST'] as const
}

export function getPostCmsBlogs202609TagsMultiLanguageUpdateLanguagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['update-languages']['post']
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
          (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['update-languages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609TagsMultiLanguageUpdateLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].tags['multi-language'][
        'update-languages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609TagsMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['update-languages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['update-languages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['update-languages']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['tags']['multi-language']['update-languages']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609TagsMultiLanguageUpdateLanguagesMutationOptions<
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

export function getCmsBlogs202609TagsObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms.blogs)['2026-09']['tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/tags/{objectId}', toValue(params), keyArgs] as const
}

export function getCmsBlogs202609TagsObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms.blogs)['2026-09']['tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCmsBlogs202609TagsObjectIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCmsBlogs202609TagsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms.blogs)['2026-09']['tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsBlogs202609TagsObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCmsBlogs202609TagsObjectIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCmsBlogs202609TagsObjectIdMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/{objectId}', 'DELETE'] as const
}

export function getDeleteCmsBlogs202609TagsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.cms.blogs)['2026-09']['tags']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsBlogs202609TagsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .tags(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsBlogs202609TagsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms.blogs)['2026-09']['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCmsBlogs202609TagsObjectIdMutationOptions<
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

export function getPatchCmsBlogs202609TagsObjectIdMutationKey() {
  return ['cms', '/cms/blogs/2026-09/tags/{objectId}', 'PATCH'] as const
}

export function getPatchCmsBlogs202609TagsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.cms.blogs)['2026-09']['tags']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsBlogs202609TagsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .tags(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsBlogs202609TagsObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.cms.blogs)['2026-09']['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.blogs)['2026-09']['tags']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCmsBlogs202609TagsObjectIdMutationOptions<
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
