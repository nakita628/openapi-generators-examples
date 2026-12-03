import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1BlocksIdQueryKey(params: Parameters<typeof client.v1.blocks>[0]) {
  return ['v1', '/v1/blocks/{id}', params] as const
}

export function getV1BlocksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.blocks>[0],
  options?: Parameters<ReturnType<typeof client.v1.blocks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BlocksIdQueryKey>
  >({
    queryKey: getV1BlocksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .blocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1BlocksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.blocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1BlocksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.blocks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1BlocksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1BlocksIdMutationKey() {
  return ['v1', '/v1/blocks/{id}', 'DELETE'] as const
}

export function getDeleteV1BlocksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.blocks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.blocks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.blocks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BlocksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.blocks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1BlocksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.blocks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.blocks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.blocks>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1BlocksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1BlocksIdMutationKey() {
  return ['v1', '/v1/blocks/{id}', 'PATCH'] as const
}

export function getPatchV1BlocksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.blocks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.blocks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.blocks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BlocksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.blocks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1BlocksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.blocks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.blocks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.blocks>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV1BlocksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1BlocksIdChildrenQueryKey(
  params: Parameters<typeof client.v1.blocks>[0],
  options?: Parameters<ReturnType<typeof client.v1.blocks>['children']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/blocks/{id}/children', params, keyArgs] as const
}

export function getV1BlocksIdChildrenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.blocks>[0],
  options?: Parameters<ReturnType<typeof client.v1.blocks>['children']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BlocksIdChildrenQueryKey>
  >({
    queryKey: getV1BlocksIdChildrenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .blocks(params)
        .children.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1BlocksIdChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.blocks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1BlocksIdChildrenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.blocks>['children']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1BlocksIdChildrenQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchV1BlocksIdChildrenMutationKey() {
  return ['v1', '/v1/blocks/{id}/children', 'PATCH'] as const
}

export function getPatchV1BlocksIdChildrenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.blocks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.blocks>['children']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.blocks>['children']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BlocksIdChildrenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.blocks(params).children.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1BlocksIdChildren<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.blocks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.blocks>['children']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.blocks>['children']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.blocks>['children']['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV1BlocksIdChildrenMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1CommentsQueryKey(options?: Parameters<typeof client.v1.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/comments', keyArgs] as const
}

export function getV1CommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.comments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CommentsQueryKey>
  >({
    queryKey: getV1CommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Comments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.comments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.comments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1CommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.comments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1CommentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1DatabasesIdQueryKey(params: Parameters<typeof client.v1.databases>[0]) {
  return ['v1', '/v1/databases/{id}', params] as const
}

export function getV1DatabasesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.databases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.databases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.databases>[0],
  options?: Parameters<ReturnType<typeof client.v1.databases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.databases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DatabasesIdQueryKey>
  >({
    queryKey: getV1DatabasesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .databases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1DatabasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.databases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.databases>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.databases>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.databases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DatabasesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.databases>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1DatabasesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchV1DatabasesIdMutationKey() {
  return ['v1', '/v1/databases/{id}', 'PATCH'] as const
}

export function getPatchV1DatabasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.databases>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.databases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.databases>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.databases>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.databases>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DatabasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.databases(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1DatabasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.databases>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.databases>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.databases>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.databases>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.databases>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV1DatabasesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DatabasesIdQueryMutationKey() {
  return ['v1', '/v1/databases/{id}/query', 'POST'] as const
}

export function getPostV1DatabasesIdQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.databases>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.databases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.databases>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.databases>['query']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.databases>['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatabasesIdQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.databases(params).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DatabasesIdQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.databases>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.databases>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.databases>['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.databases>['query']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.databases>['query']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1DatabasesIdQueryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1PagesIdQueryKey(params: Parameters<typeof client.v1.pages>[0]) {
  return ['v1', '/v1/pages/{id}', params] as const
}

export function getV1PagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.pages>[0],
  options?: Parameters<ReturnType<typeof client.v1.pages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.pages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PagesIdQueryKey>
  >({
    queryKey: getV1PagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .pages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1PagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.pages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.pages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.pages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PagesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.pages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PagesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchV1PagesIdMutationKey() {
  return ['v1', '/v1/pages/{id}', 'PATCH'] as const
}

export function getPatchV1PagesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pages>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.pages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.pages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.pages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.pages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.pages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1PagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pages>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.pages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.pages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.pages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.pages>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV1PagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1PagesPageIdPropertiesPropertyIdQueryKey(
  params: Parameters<typeof client.v1.pages>[0],
  params2: Parameters<ReturnType<typeof client.v1.pages>['properties']>[0],
) {
  return ['v1', '/v1/pages/{page_id}/properties/{property_id}', params, params2] as const
}

export function getV1PagesPageIdPropertiesPropertyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.pages>['properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.pages>['properties']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.pages>[0],
  params2: Parameters<ReturnType<typeof client.v1.pages>['properties']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.pages>['properties']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.pages>['properties']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PagesPageIdPropertiesPropertyIdQueryKey>
  >({
    queryKey: getV1PagesPageIdPropertiesPropertyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .pages(params)
        .properties(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1PagesPageIdPropertiesPropertyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.pages>['properties']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.pages>['properties']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.pages>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.pages>['properties']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.pages>['properties']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PagesPageIdPropertiesPropertyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.pages>['properties']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PagesPageIdPropertiesPropertyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1UsersIdQueryKey(params: Parameters<typeof client.v1.users>[0]) {
  return ['v1', '/v1/users/{id}', params] as const
}

export function getV1UsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersIdQueryKey>
  >({
    queryKey: getV1UsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1UsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1UsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
