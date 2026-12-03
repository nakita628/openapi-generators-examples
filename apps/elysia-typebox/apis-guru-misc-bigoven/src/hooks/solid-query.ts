import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCollectionKey() {
  return ['collection'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getGrocerylistKey() {
  return ['grocerylist'] as const
}

export function getImageKey() {
  return ['image'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getRecipeKey() {
  return ['recipe'] as const
}

export function getRecipesKey() {
  return ['recipes'] as const
}

export function getCollectionIdQueryKey(
  params: Parameters<typeof client.collection>[0],
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collection', '/collection/{id}', params, keyArgs] as const
}

export function getCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.collection>[0],
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionIdQueryKey>
  >({
    queryKey: getCollectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collection(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.collection>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collection>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCollectionIdMetaQueryKey(params: Parameters<typeof client.collection>[0]) {
  return ['collection', '/collection/{id}/meta', params] as const
}

export function getCollectionIdMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collection>[0],
  options?: Parameters<ReturnType<typeof client.collection>['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionIdMetaQueryKey>
  >({
    queryKey: getCollectionIdMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collection(params)
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collection>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionIdMetaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collection>['meta']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionIdMetaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGrocerylistQueryKey() {
  return ['grocerylist', '/grocerylist'] as const
}

export function getGrocerylistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.get>>['error'], null>,
>(options?: Parameters<typeof client.grocerylist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrocerylistQueryKey>
  >({
    queryKey: getGrocerylistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.grocerylist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGrocerylist<
  TData = Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGrocerylistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.grocerylist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGrocerylistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteGrocerylistMutationKey() {
  return ['grocerylist', '/grocerylist', 'DELETE'] as const
}

export function getDeleteGrocerylistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grocerylist.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.grocerylist.delete>[0]
      options?: Parameters<typeof client.grocerylist.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGrocerylistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGrocerylist<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.grocerylist.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.grocerylist.delete>[0]
            options?: Parameters<typeof client.grocerylist.delete>[1]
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
    const mutationDefaults = getDeleteGrocerylistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGrocerylistClearcheckedlinesMutationKey() {
  return ['grocerylist', '/grocerylist/clearcheckedlines', 'POST'] as const
}

export function getPostGrocerylistClearcheckedlinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.grocerylist.clearcheckedlines.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.grocerylist.clearcheckedlines.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[0]
      options?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrocerylistClearcheckedlinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.clearcheckedlines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGrocerylistClearcheckedlines<
  TError = Exclude<
    Awaited<ReturnType<typeof client.grocerylist.clearcheckedlines.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.grocerylist.clearcheckedlines.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[0]
            options?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[1]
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
    const mutationDefaults = getPostGrocerylistClearcheckedlinesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGrocerylistDepartmentMutationKey() {
  return ['grocerylist', '/grocerylist/department', 'POST'] as const
}

export function getPostGrocerylistDepartmentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.department.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.grocerylist.department.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.grocerylist.department.post>[0]
      options?: Parameters<typeof client.grocerylist.department.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrocerylistDepartmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.department.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGrocerylistDepartment<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.department.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.grocerylist.department.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.grocerylist.department.post>[0]
            options?: Parameters<typeof client.grocerylist.department.post>[1]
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
    const mutationDefaults = getPostGrocerylistDepartmentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGrocerylistItemMutationKey() {
  return ['grocerylist', '/grocerylist/item', 'POST'] as const
}

export function getPostGrocerylistItemMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.item.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grocerylist.item.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.grocerylist.item.post>[0]
      options?: Parameters<typeof client.grocerylist.item.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrocerylistItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.item.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGrocerylistItem<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.item.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.grocerylist.item.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.grocerylist.item.post>[0]
            options?: Parameters<typeof client.grocerylist.item.post>[1]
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
    const mutationDefaults = getPostGrocerylistItemMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutGrocerylistItemGuidMutationKey() {
  return ['grocerylist', '/grocerylist/item/{guid}', 'PUT'] as const
}

export function getPutGrocerylistItemGuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.grocerylist.item>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[0]
      options?: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGrocerylistItemGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.item(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGrocerylistItemGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.grocerylist.item>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[0]
            options?: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[1]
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
    const mutationDefaults = getPutGrocerylistItemGuidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGrocerylistItemGuidMutationKey() {
  return ['grocerylist', '/grocerylist/item/{guid}', 'DELETE'] as const
}

export function getDeleteGrocerylistItemGuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.grocerylist.item>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGrocerylistItemGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.item(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGrocerylistItemGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.grocerylist.item>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[1]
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
    const mutationDefaults = getDeleteGrocerylistItemGuidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGrocerylistLineMutationKey() {
  return ['grocerylist', '/grocerylist/line', 'POST'] as const
}

export function getPostGrocerylistLineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.line.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grocerylist.line.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.grocerylist.line.post>[0]
      options?: Parameters<typeof client.grocerylist.line.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrocerylistLineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.line.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGrocerylistLine<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.line.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.grocerylist.line.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.grocerylist.line.post>[0]
            options?: Parameters<typeof client.grocerylist.line.post>[1]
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
    const mutationDefaults = getPostGrocerylistLineMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGrocerylistRecipeMutationKey() {
  return ['grocerylist', '/grocerylist/recipe', 'POST'] as const
}

export function getPostGrocerylistRecipeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.recipe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grocerylist.recipe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.grocerylist.recipe.post>[0]
      options?: Parameters<typeof client.grocerylist.recipe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrocerylistRecipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.recipe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGrocerylistRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.recipe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.grocerylist.recipe.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.grocerylist.recipe.post>[0]
            options?: Parameters<typeof client.grocerylist.recipe.post>[1]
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
    const mutationDefaults = getPostGrocerylistRecipeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGrocerylistSyncMutationKey() {
  return ['grocerylist', '/grocerylist/sync', 'POST'] as const
}

export function getPostGrocerylistSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grocerylist.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.grocerylist.sync.post>[0]
      options?: Parameters<typeof client.grocerylist.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrocerylistSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grocerylist.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGrocerylistSync<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.grocerylist.sync.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.grocerylist.sync.post>[0]
            options?: Parameters<typeof client.grocerylist.sync.post>[1]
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
    const mutationDefaults = getPostGrocerylistSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostImageAvatarMutationKey() {
  return ['image', '/image/avatar', 'POST'] as const
}

export function getPostImageAvatarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.image.avatar.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.image.avatar.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.image.avatar.post>[0]
      options?: Parameters<typeof client.image.avatar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImageAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.image.avatar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostImageAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.image.avatar.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.image.avatar.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.image.avatar.post>[0]
            options?: Parameters<typeof client.image.avatar.post>[1]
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
    const mutationDefaults = getPostImageAvatarMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutMeMutationKey() {
  return ['me', '/me', 'PUT'] as const
}

export function getPutMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.put>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.me.put>[0]; options?: Parameters<typeof client.me.put>[1] },
    TOnMutateResult
  >({
    mutationKey: getPutMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.put>[0]
            options?: Parameters<typeof client.me.put>[1]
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
    const mutationDefaults = getPutMeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutMePersonalMutationKey() {
  return ['me', '/me/personal', 'PUT'] as const
}

export function getPutMePersonalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.personal.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.personal.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.personal.put>[0]
      options?: Parameters<typeof client.me.personal.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMePersonalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.personal.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMePersonal<
  TError = Exclude<Awaited<ReturnType<typeof client.me.personal.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.personal.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.personal.put>[0]
            options?: Parameters<typeof client.me.personal.put>[1]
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
    const mutationDefaults = getPutMePersonalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutMePreferencesMutationKey() {
  return ['me', '/me/preferences', 'PUT'] as const
}

export function getPutMePreferencesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.preferences.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.preferences.put>[0]
      options?: Parameters<typeof client.me.preferences.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMePreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMePreferences<
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.preferences.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.preferences.put>[0]
            options?: Parameters<typeof client.me.preferences.put>[1]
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
    const mutationDefaults = getPutMePreferencesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMePreferencesOptionsQueryKey() {
  return ['me', '/me/preferences/options'] as const
}

export function getMePreferencesOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.preferences.options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.options.get>>['error'], null>,
>(options?: Parameters<typeof client.me.preferences.options.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.preferences.options.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMePreferencesOptionsQueryKey>
  >({
    queryKey: getMePreferencesOptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.preferences.options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMePreferencesOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.preferences.options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.options.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.preferences.options.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMePreferencesOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.preferences.options.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMePreferencesOptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutMeProfileMutationKey() {
  return ['me', '/me/profile', 'PUT'] as const
}

export function getPutMeProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.profile.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.profile.put>[0]
      options?: Parameters<typeof client.me.profile.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMeProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.me.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.profile.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.profile.put>[0]
            options?: Parameters<typeof client.me.profile.put>[1]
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
    const mutationDefaults = getPutMeProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeSkinnyQueryKey() {
  return ['me', '/me/skinny'] as const
}

export function getMeSkinnyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.skinny.get>>['error'], null>,
>(options?: Parameters<typeof client.me.skinny.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeSkinnyQueryKey>
  >({
    queryKey: getMeSkinnyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.skinny.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeSkinny<
  TData = Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.skinny.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeSkinnyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.skinny.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeSkinnyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutRecipeMutationKey() {
  return ['recipe', '/recipe', 'PUT'] as const
}

export function getPutRecipeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipe.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.put>[0]
      options?: Parameters<typeof client.recipe.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipe.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recipe.put>[0]
            options?: Parameters<typeof client.recipe.put>[1]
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
    const mutationDefaults = getPutRecipeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRecipeMutationKey() {
  return ['recipe', '/recipe', 'POST'] as const
}

export function getPostRecipeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.post>[0]
      options?: Parameters<typeof client.recipe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipe.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recipe.post>[0]
            options?: Parameters<typeof client.recipe.post>[1]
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
    const mutationDefaults = getPostRecipeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeAutocompleteQueryKey(
  options: Parameters<typeof client.recipe.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete', keyArgs] as const
}

export function getRecipeAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>['error'], null>,
>(options: Parameters<typeof client.recipe.autocomplete.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeAutocompleteQueryKey>
  >({
    queryKey: getRecipeAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.autocomplete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeAutocompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipe.autocomplete.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRecipeAutocompleteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipeAutocompleteAllQueryKey(
  options: Parameters<typeof client.recipe.autocomplete.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete/all', keyArgs] as const
}

export function getRecipeAutocompleteAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>['error'], null>,
>(options: Parameters<typeof client.recipe.autocomplete.all.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeAutocompleteAllQueryKey>
  >({
    queryKey: getRecipeAutocompleteAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.autocomplete.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeAutocompleteAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeAutocompleteAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipe.autocomplete.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRecipeAutocompleteAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipeAutocompleteMineQueryKey(
  options: Parameters<typeof client.recipe.autocomplete.mine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete/mine', keyArgs] as const
}

export function getRecipeAutocompleteMineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>['error'], null>,
>(options: Parameters<typeof client.recipe.autocomplete.mine.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeAutocompleteMineQueryKey>
  >({
    queryKey: getRecipeAutocompleteMineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.autocomplete.mine.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeAutocompleteMine<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeAutocompleteMineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipe.autocomplete.mine.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRecipeAutocompleteMineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipeCategoriesQueryKey() {
  return ['recipe', '/recipe/categories'] as const
}

export function getRecipeCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.recipe.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipe.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeCategoriesQueryKey>
  >({
    queryKey: getRecipeCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipeCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipeGetActiveRecipeQueryKey(
  options: Parameters<typeof client.recipe.get.active.recipe.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/get/active/recipe', keyArgs] as const
}

export function getRecipeGetActiveRecipeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>['error'], null>,
>(options: Parameters<typeof client.recipe.get.active.recipe.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeGetActiveRecipeQueryKey>
  >({
    queryKey: getRecipeGetActiveRecipeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.get.active.recipe.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeGetActiveRecipe<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeGetActiveRecipeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipe.get.active.recipe.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRecipeGetActiveRecipeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRecipeGetSavedStepMutationKey() {
  return ['recipe', '/recipe/get/saved/step', 'POST'] as const
}

export function getPostRecipeGetSavedStepMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.saved.step.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipe.get.saved.step.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.recipe.get.saved.step.post>[0]
      options: Parameters<typeof client.recipe.get.saved.step.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeGetSavedStepMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.get.saved.step.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeGetSavedStep<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.saved.step.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.get.saved.step.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.recipe.get.saved.step.post>[0]
            options: Parameters<typeof client.recipe.get.saved.step.post>[1]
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
    const mutationDefaults = getPostRecipeGetSavedStepMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRecipeGetStepNumberMutationKey() {
  return ['recipe', '/recipe/get/step/number', 'POST'] as const
}

export function getPostRecipeGetStepNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.step.number.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.get.step.number.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.recipe.get.step.number.post>[0]
      options: Parameters<typeof client.recipe.get.step.number.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeGetStepNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.get.step.number.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeGetStepNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.step.number.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.get.step.number.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.recipe.get.step.number.post>[0]
            options: Parameters<typeof client.recipe.get.step.number.post>[1]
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
    const mutationDefaults = getPostRecipeGetStepNumberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipePhotosPendingQueryKey() {
  return ['recipe', '/recipe/photos/pending'] as const
}

export function getRecipePhotosPendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.photos.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.photos.pending.get>>['error'], null>,
>(options?: Parameters<typeof client.recipe.photos.pending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipe.photos.pending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipePhotosPendingQueryKey>
  >({
    queryKey: getRecipePhotosPendingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.photos.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipePhotosPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.photos.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.photos.pending.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.photos.pending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipePhotosPendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.photos.pending.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipePhotosPendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRecipePostStepMutationKey() {
  return ['recipe', '/recipe/post/step', 'POST'] as const
}

export function getPostRecipePostStepMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.post.step.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipe.post.step.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.recipe.post.step.post>[0]
      options: Parameters<typeof client.recipe.post.step.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipePostStepMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.post.step.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipePostStep<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.post.step.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.post.step.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.recipe.post.step.post>[0]
            options: Parameters<typeof client.recipe.post.step.post>[1]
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
    const mutationDefaults = getPostRecipePostStepMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutRecipeReviewRepliesReplyIdMutationKey() {
  return ['recipe', '/recipe/review/replies/{replyId}', 'PUT'] as const
}

export function getPutRecipeReviewRepliesReplyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe.review.replies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeReviewRepliesReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.review.replies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRecipeReviewRepliesReplyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe.review.replies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[1]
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
    const mutationDefaults = getPutRecipeReviewRepliesReplyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRecipeReviewRepliesReplyIdMutationKey() {
  return ['recipe', '/recipe/review/replies/{replyId}', 'DELETE'] as const
}

export function getDeleteRecipeReviewRepliesReplyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe.review.replies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecipeReviewRepliesReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.review.replies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRecipeReviewRepliesReplyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe.review.replies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[1]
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
    const mutationDefaults = getDeleteRecipeReviewRepliesReplyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeReviewReviewIdQueryKey(
  params: Parameters<typeof client.recipe.review>[0],
) {
  return ['recipe', '/recipe/review/{reviewId}', params] as const
}

export function getRecipeReviewReviewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review>[0],
  options?: Parameters<ReturnType<typeof client.recipe.review>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeReviewReviewIdQueryKey>
  >({
    queryKey: getRecipeReviewReviewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe
        .review(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe.review>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeReviewReviewIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe.review>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeReviewReviewIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRecipeReviewReviewIdMutationKey() {
  return ['recipe', '/recipe/review/{reviewId}', 'PUT'] as const
}

export function getPutRecipeReviewReviewIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe.review>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe.review>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipe.review>['put']>[0]
      options?: Parameters<ReturnType<typeof client.recipe.review>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeReviewReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.review(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRecipeReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe.review>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipe.review>['put']>[0]
            options?: Parameters<ReturnType<typeof client.recipe.review>['put']>[1]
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
    const mutationDefaults = getPutRecipeReviewReviewIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeReviewReviewIdRepliesQueryKey(
  params: Parameters<typeof client.recipe.review>[0],
  options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/review/{reviewId}/replies', params, keyArgs] as const
}

export function getRecipeReviewReviewIdRepliesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review>[0],
  options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeReviewReviewIdRepliesQueryKey>
  >({
    queryKey: getRecipeReviewReviewIdRepliesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe
        .review(params)
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeReviewReviewIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe.review>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeReviewReviewIdRepliesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeReviewReviewIdRepliesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRecipeReviewReviewIdRepliesMutationKey() {
  return ['recipe', '/recipe/review/{reviewId}/replies', 'POST'] as const
}

export function getPostRecipeReviewReviewIdRepliesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe.review>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeReviewReviewIdRepliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.review(params).replies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeReviewReviewIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe.review>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[1]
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
    const mutationDefaults = getPostRecipeReviewReviewIdRepliesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRecipeScanMutationKey() {
  return ['recipe', '/recipe/scan', 'POST'] as const
}

export function getPostRecipeScanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.scan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipe.scan.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.recipe.scan.post>[0]
      options?: Parameters<typeof client.recipe.scan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.scan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeScan<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.scan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipe.scan.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.recipe.scan.post>[0]
            options?: Parameters<typeof client.recipe.scan.post>[1]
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
    const mutationDefaults = getPostRecipeScanMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeStepsIdQueryKey(
  params: Parameters<typeof client.recipe.steps>[0],
  options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/steps/{id}', params, keyArgs] as const
}

export function getRecipeStepsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.steps>[0],
  options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeStepsIdQueryKey>
  >({
    queryKey: getRecipeStepsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe
        .steps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeStepsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe.steps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeStepsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipeStepsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRecipeIdQueryKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{id}', params, keyArgs] as const
}

export function getRecipeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeIdQueryKey>
  >({
    queryKey: getRecipeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteRecipeIdMutationKey() {
  return ['recipe', '/recipe/{id}', 'DELETE'] as const
}

export function getDeleteRecipeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.recipe>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.recipe>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecipeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRecipeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.recipe>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['delete']>[1]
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
    const mutationDefaults = getDeleteRecipeIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeIdZapQueryKey(params: Parameters<typeof client.recipe>[0]) {
  return ['recipe', '/recipe/{id}/zap', params] as const
}

export function getRecipeIdZapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['zap']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeIdZapQueryKey>
  >({
    queryKey: getRecipeIdZapQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .zap.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeIdZap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeIdZapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['zap']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipeIdZapQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRecipeRecipeIdFeedbackMutationKey() {
  return ['recipe', '/recipe/{recipeId}/feedback', 'POST'] as const
}

export function getPostRecipeRecipeIdFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['feedback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeRecipeIdFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeRecipeIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['feedback']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[1]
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
    const mutationDefaults = getPostRecipeRecipeIdFeedbackMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRecipeRecipeIdImageMutationKey() {
  return ['recipe', '/recipe/{recipeId}/image', 'POST'] as const
}

export function getPostRecipeRecipeIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[0]
      options?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeRecipeIdImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeRecipeIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[1]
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
    const mutationDefaults = getPostRecipeRecipeIdImageMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeRecipeIdImagesQueryKey(params: Parameters<typeof client.recipe>[0]) {
  return ['recipe', '/recipe/{recipeId}/images', params] as const
}

export function getRecipeRecipeIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdImagesQueryKey>
  >({
    queryKey: getRecipeRecipeIdImagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['images']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdImagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRecipeRecipeIdNoteMutationKey() {
  return ['recipe', '/recipe/{recipeId}/note', 'POST'] as const
}

export function getPostRecipeRecipeIdNoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['note']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['note']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipe>['note']['post']>[0]
      options?: Parameters<ReturnType<typeof client.recipe>['note']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeRecipeIdNoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).note.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeRecipeIdNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['note']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['note']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipe>['note']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['note']['post']>[1]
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
    const mutationDefaults = getPostRecipeRecipeIdNoteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeRecipeIdNoteNoteIdQueryKey(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
) {
  return ['recipe', '/recipe/{recipeId}/note/{noteId}', params, params2] as const
}

export function getRecipeRecipeIdNoteNoteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdNoteNoteIdQueryKey>
  >({
    queryKey: getRecipeRecipeIdNoteNoteIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .note(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdNoteNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  params2: () => Parameters<ReturnType<typeof client.recipe>['note']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdNoteNoteIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdNoteNoteIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRecipeRecipeIdNoteNoteIdMutationKey() {
  return ['recipe', '/recipe/{recipeId}/note/{noteId}', 'PUT'] as const
}

export function getPutRecipeRecipeIdNoteNoteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeRecipeIdNoteNoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).note(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRecipeRecipeIdNoteNoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  params2: () => Parameters<ReturnType<typeof client.recipe>['note']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[1]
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
    const mutationDefaults = getPutRecipeRecipeIdNoteNoteIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRecipeRecipeIdNoteNoteIdMutationKey() {
  return ['recipe', '/recipe/{recipeId}/note/{noteId}', 'DELETE'] as const
}

export function getDeleteRecipeRecipeIdNoteNoteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecipeRecipeIdNoteNoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).note(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRecipeRecipeIdNoteNoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  params2: () => Parameters<ReturnType<typeof client.recipe>['note']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[1]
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
    const mutationDefaults = getDeleteRecipeRecipeIdNoteNoteIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeRecipeIdNotesQueryKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/notes', params, keyArgs] as const
}

export function getRecipeRecipeIdNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdNotesQueryKey>
  >({
    queryKey: getRecipeRecipeIdNotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdNotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRecipeRecipeIdPhotosQueryKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/photos', params, keyArgs] as const
}

export function getRecipeRecipeIdPhotosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdPhotosQueryKey>
  >({
    queryKey: getRecipeRecipeIdPhotosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .photos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdPhotos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdPhotosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdPhotosQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRecipeRecipeIdRelatedQueryKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/related', params, keyArgs] as const
}

export function getRecipeRecipeIdRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdRelatedQueryKey>
  >({
    queryKey: getRecipeRecipeIdRelatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdRelatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdRelatedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRecipeRecipeIdReviewQueryKey(params: Parameters<typeof client.recipe>[0]) {
  return ['recipe', '/recipe/{recipeId}/review', params] as const
}

export function getRecipeRecipeIdReviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['review']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdReviewQueryKey>
  >({
    queryKey: getRecipeRecipeIdReviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .review.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdReview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdReviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['review']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdReviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRecipeRecipeIdReviewMutationKey() {
  return ['recipe', '/recipe/{recipeId}/review', 'POST'] as const
}

export function getPostRecipeRecipeIdReviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipe>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipe>['review']['post']>[0]
      options?: Parameters<ReturnType<typeof client.recipe>['review']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeRecipeIdReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).review.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecipeRecipeIdReview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.recipe>['review']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['review']['post']>[1]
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
    const mutationDefaults = getPostRecipeRecipeIdReviewMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeRecipeIdReviewReviewIdQueryKey(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
) {
  return ['recipe', '/recipe/{recipeId}/review/{reviewId}', params, params2] as const
}

export function getRecipeRecipeIdReviewReviewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdReviewReviewIdQueryKey>
  >({
    queryKey: getRecipeRecipeIdReviewReviewIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .review(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  params2: () => Parameters<ReturnType<typeof client.recipe>['review']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdReviewReviewIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdReviewReviewIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRecipeRecipeIdReviewReviewIdMutationKey() {
  return ['recipe', '/recipe/{recipeId}/review/{reviewId}', 'PUT'] as const
}

export function getPutRecipeRecipeIdReviewReviewIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeRecipeIdReviewReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).review(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRecipeRecipeIdReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  params2: () => Parameters<ReturnType<typeof client.recipe>['review']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[1]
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
    const mutationDefaults = getPutRecipeRecipeIdReviewReviewIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRecipeRecipeIdReviewReviewIdMutationKey() {
  return ['recipe', '/recipe/{recipeId}/review/{reviewId}', 'DELETE'] as const
}

export function getDeleteRecipeRecipeIdReviewReviewIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecipeRecipeIdReviewReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe(params).review(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRecipeRecipeIdReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recipe>[0],
  params2: () => Parameters<ReturnType<typeof client.recipe>['review']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.recipe>['review']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteRecipeRecipeIdReviewReviewIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecipeRecipeIdReviewsQueryKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/reviews', params, keyArgs] as const
}

export function getRecipeRecipeIdReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdReviewsQueryKey>
  >({
    queryKey: getRecipeRecipeIdReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdReviewsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRecipeRecipeIdScansQueryKey(params: Parameters<typeof client.recipe>[0]) {
  return ['recipe', '/recipe/{recipeId}/scans', params] as const
}

export function getRecipeRecipeIdScansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['scans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeRecipeIdScansQueryKey>
  >({
    queryKey: getRecipeRecipeIdScansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipe(params)
        .scans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipeRecipeIdScans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.recipe>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeRecipeIdScansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['scans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeRecipeIdScansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRecipesQueryKey(options?: Parameters<typeof client.recipes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes', keyArgs] as const
}

export function getRecipesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesQueryKey>
  >({
    queryKey: getRecipesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipes<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRecipesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipesRandomQueryKey() {
  return ['recipes', '/recipes/random'] as const
}

export function getRecipesRandomQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesRandomQueryKey>
  >({
    queryKey: getRecipesRandomQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipesRandom<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRecipesRandomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.random.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipesRandomQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipesRavesQueryKey(options?: Parameters<typeof client.recipes.raves.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/raves', keyArgs] as const
}

export function getRecipesRavesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.raves.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.raves.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesRavesQueryKey>
  >({
    queryKey: getRecipesRavesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.raves.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipesRaves<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.raves.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRecipesRavesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.raves.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipesRavesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipesRecentviewsQueryKey(
  options?: Parameters<typeof client.recipes.recentviews.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/recentviews', keyArgs] as const
}

export function getRecipesRecentviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.recentviews.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.recentviews.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.recentviews.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.recentviews.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesRecentviewsQueryKey>
  >({
    queryKey: getRecipesRecentviewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.recentviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipesRecentviews<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.recentviews.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.recentviews.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.recentviews.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipesRecentviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.recentviews.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipesRecentviewsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipesTop25randomQueryKey(
  options?: Parameters<typeof client.recipes.top25random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/top25random', keyArgs] as const
}

export function getRecipesTop25randomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.top25random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.top25random.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.top25random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.top25random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesTop25randomQueryKey>
  >({
    queryKey: getRecipesTop25randomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.top25random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecipesTop25random<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.top25random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.top25random.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.top25random.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipesTop25randomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.top25random.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipesTop25randomQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecipesIdQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}', params, keyArgs] as const
}

export function getRecipesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdQueryKey>
  >({
    queryKey: getRecipesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRecipesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.recipes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
