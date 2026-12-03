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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3BlogsByurlQueryKey(options: Parameters<typeof client.v3.blogs.byurl.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/byurl', keyArgs] as const
}

export function getV3BlogsByurlQueryOptions(
  options: Parameters<typeof client.v3.blogs.byurl.get>[0],
) {
  return {
    queryKey: getV3BlogsByurlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.blogs.byurl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3BlogsByurl<
  TData = Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
          ReturnType<typeof getV3BlogsByurlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v3.blogs.byurl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3BlogsByurlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.blogs.byurl.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}', toValue(params), keyArgs] as const
}

export function getV3BlogsBlogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3BlogsBlogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/comments', toValue(params), keyArgs] as const
}

export function getV3BlogsBlogIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdCommentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/pages', toValue(params), keyArgs] as const
}

export function getV3BlogsBlogIdPagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdPagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdPagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .pages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>) {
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
      const { data, error } = await client.v3.blogs(toValue(params)).pages.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/blogs/{blogId}/pages/{pageId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3BlogsBlogIdPagesPageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdPagesPageIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .pages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPagesPageIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdPagesPageIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .pages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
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
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .pages(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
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
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .pages(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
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
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .pages(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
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
        .blogs(toValue(params))
        .pages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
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
        .blogs(toValue(params))
        .pages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/pageviews', toValue(params), keyArgs] as const
}

export function getV3BlogsBlogIdPageviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdPageviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .pageviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPageviewsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdPageviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .pageviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts', toValue(params), keyArgs] as const
}

export function getV3BlogsBlogIdPostsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdPostsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdPostsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .posts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>) {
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
      const { data, error } = await client.v3.blogs(toValue(params)).posts.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/bypath', toValue(params), keyArgs] as const
}

export function getV3BlogsBlogIdPostsBypathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdPostsBypathQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts.bypath.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPostsBypathQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdPostsBypathQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .posts.bypath.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/search', toValue(params), keyArgs] as const
}

export function getV3BlogsBlogIdPostsSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdPostsSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts.search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPostsSearchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdPostsSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .posts.search.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsPostIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/blogs/{blogId}/posts/{postId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3BlogsBlogIdPostsPostIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdPostsPostIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPostsPostIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3BlogsBlogIdPostsPostIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .posts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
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
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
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
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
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
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/blogs/{blogId}/posts/{postId}/comments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3BlogsBlogIdPostsPostIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV3BlogsBlogIdPostsPostIdCommentsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts(toValue(params2))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPostsPostIdCommentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3BlogsBlogIdPostsPostIdCommentsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .posts(toValue(params2))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .blogs(toValue(params))
        .posts(toValue(params2))
        .comments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3BlogsBlogIdPostsPostIdCommentsCommentIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .blogs(toValue(params))
          .posts(toValue(params2))
          .comments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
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
        .blogs(toValue(params))
        .posts(toValue(params2))
        .comments(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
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
        .blogs(toValue(params))
        .posts(toValue(params2))
        .comments(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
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
        .blogs(toValue(params))
        .posts(toValue(params2))
        .comments(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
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
        .blogs(toValue(params))
        .posts(toValue(params2))
        .comments(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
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
        .blogs(toValue(params))
        .posts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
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
        .blogs(toValue(params))
        .posts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.blogs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV3UsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
) {
  return ['v3', '/v3/users/{userId}', toValue(params)] as const
}

export function getV3UsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3UsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3UsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3UsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3UsersUserIdBlogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/users/{userId}/blogs', toValue(params), keyArgs] as const
}

export function getV3UsersUserIdBlogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3UsersUserIdBlogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .users(toValue(params))
        .blogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3UsersUserIdBlogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3UsersUserIdBlogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .users(toValue(params))
          .blogs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3UsersUserIdBlogsBlogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/users/{userId}/blogs/{blogId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3UsersUserIdBlogsBlogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3UsersUserIdBlogsBlogIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .users(toValue(params))
        .blogs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3UsersUserIdBlogsBlogIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3UsersUserIdBlogsBlogIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .users(toValue(params))
          .blogs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3UsersUserIdBlogsBlogIdPostsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/users/{userId}/blogs/{blogId}/posts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3UsersUserIdBlogsBlogIdPostsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3UsersUserIdBlogsBlogIdPostsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .users(toValue(params))
        .blogs(toValue(params2))
        .posts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3UsersUserIdBlogsBlogIdPostsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3UsersUserIdBlogsBlogIdPostsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .users(toValue(params))
          .blogs(toValue(params2))
          .posts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/users/{userId}/blogs/{blogId}/posts/{postId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV3UsersUserIdBlogsBlogIdPostsPostIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .users(toValue(params))
        .blogs(toValue(params2))
        .posts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.users>['blogs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3UsersUserIdBlogsBlogIdPostsPostIdQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .users(toValue(params))
          .blogs(toValue(params2))
          .posts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
