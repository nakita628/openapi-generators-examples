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
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collection', '/collection/{id}', toValue(params), keyArgs] as const
}

export function getCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collection(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collection(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionIdMetaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
) {
  return ['collection', '/collection/{id}/meta', toValue(params)] as const
}

export function getCollectionIdMetaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
  options?: Parameters<ReturnType<typeof client.collection>['meta']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionIdMetaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collection(toValue(params))
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collection>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionIdMetaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collection>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionIdMetaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collection(toValue(params))
          .meta.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function getCollectionsQueryOptions(options?: Parameters<typeof client.collections.get>[0]) {
  return {
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          ReturnType<typeof getCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.collections.get({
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

export function getGrocerylistQueryKey() {
  return ['grocerylist', '/grocerylist'] as const
}

export function getGrocerylistQueryOptions(options?: Parameters<typeof client.grocerylist.get>[0]) {
  return {
    queryKey: getGrocerylistQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.grocerylist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGrocerylist<
  TData = Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
          ReturnType<typeof getGrocerylistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.grocerylist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGrocerylistQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.grocerylist.get({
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

export function useDeleteGrocerylist<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.grocerylist.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.grocerylist.delete>[0]
            options?: Parameters<typeof client.grocerylist.delete>[1]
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
  const mutationDefaults = getDeleteGrocerylistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostGrocerylistClearcheckedlines<
  TError = Exclude<
    Awaited<ReturnType<typeof client.grocerylist.clearcheckedlines.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGrocerylistClearcheckedlinesMutationOptions<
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

export function usePostGrocerylistDepartment<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.department.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGrocerylistDepartmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostGrocerylistItem<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.item.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGrocerylistItemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.grocerylist.item>[0]>) {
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
      const { data, error } = await client.grocerylist.item(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGrocerylistItemGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grocerylist.item>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGrocerylistItemGuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.grocerylist.item>[0]>) {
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
      const { data, error } = await client.grocerylist.item(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGrocerylistItemGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grocerylist.item>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGrocerylistItemGuidMutationOptions<TError, TOnMutateResult>(
    params,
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

export function usePostGrocerylistLine<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.line.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGrocerylistLineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostGrocerylistRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.recipe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGrocerylistRecipeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostGrocerylistSync<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGrocerylistSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostImageAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.image.avatar.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.image.avatar.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.image.avatar.post>[0]
            options?: Parameters<typeof client.image.avatar.post>[1]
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
  const mutationDefaults = getPostImageAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function usePutMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.put>[0]
            options?: Parameters<typeof client.me.put>[1]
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
  const mutationDefaults = getPutMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutMePersonal<
  TError = Exclude<Awaited<ReturnType<typeof client.me.personal.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.personal.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.personal.put>[0]
            options?: Parameters<typeof client.me.personal.put>[1]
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
  const mutationDefaults = getPutMePersonalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutMePreferences<
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.preferences.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.preferences.put>[0]
            options?: Parameters<typeof client.me.preferences.put>[1]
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
  const mutationDefaults = getPutMePreferencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMePreferencesOptionsQueryKey() {
  return ['me', '/me/preferences/options'] as const
}

export function getMePreferencesOptionsQueryOptions(
  options?: Parameters<typeof client.me.preferences.options.get>[0],
) {
  return {
    queryKey: getMePreferencesOptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.preferences.options.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMePreferencesOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.preferences.options.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.options.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.preferences.options.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.me.preferences.options.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMePreferencesOptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.preferences.options.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMePreferencesOptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.preferences.options.get({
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

export function usePutMeProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.me.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.profile.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.profile.put>[0]
            options?: Parameters<typeof client.me.profile.put>[1]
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
  const mutationDefaults = getPutMeProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeSkinnyQueryKey() {
  return ['me', '/me/skinny'] as const
}

export function getMeSkinnyQueryOptions(options?: Parameters<typeof client.me.skinny.get>[0]) {
  return {
    queryKey: getMeSkinnyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.skinny.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeSkinny<
  TData = Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.skinny.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
          ReturnType<typeof getMeSkinnyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.skinny.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeSkinnyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.skinny.get({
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

export function usePutRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipe.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recipe.put>[0]
            options?: Parameters<typeof client.recipe.put>[1]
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
  const mutationDefaults = getPutRecipeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipe.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recipe.post>[0]
            options?: Parameters<typeof client.recipe.post>[1]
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
  const mutationDefaults = getPostRecipeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipeAutocompleteQueryKey(
  options: Parameters<typeof client.recipe.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete', keyArgs] as const
}

export function getRecipeAutocompleteQueryOptions(
  options: Parameters<typeof client.recipe.autocomplete.get>[0],
) {
  return {
    queryKey: getRecipeAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe.autocomplete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeAutocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipe.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipeAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe.autocomplete.get({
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

export function getRecipeAutocompleteAllQueryKey(
  options: Parameters<typeof client.recipe.autocomplete.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete/all', keyArgs] as const
}

export function getRecipeAutocompleteAllQueryOptions(
  options: Parameters<typeof client.recipe.autocomplete.all.get>[0],
) {
  return {
    queryKey: getRecipeAutocompleteAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe.autocomplete.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeAutocompleteAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeAutocompleteAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipe.autocomplete.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipeAutocompleteAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe.autocomplete.all.get({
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

export function getRecipeAutocompleteMineQueryKey(
  options: Parameters<typeof client.recipe.autocomplete.mine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete/mine', keyArgs] as const
}

export function getRecipeAutocompleteMineQueryOptions(
  options: Parameters<typeof client.recipe.autocomplete.mine.get>[0],
) {
  return {
    queryKey: getRecipeAutocompleteMineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe.autocomplete.mine.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeAutocompleteMine<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeAutocompleteMineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipe.autocomplete.mine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipeAutocompleteMineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe.autocomplete.mine.get({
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

export function getRecipeCategoriesQueryKey() {
  return ['recipe', '/recipe/categories'] as const
}

export function getRecipeCategoriesQueryOptions(
  options?: Parameters<typeof client.recipe.categories.get>[0],
) {
  return {
    queryKey: getRecipeCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipe.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipeCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe.categories.get({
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

export function getRecipeGetActiveRecipeQueryKey(
  options: Parameters<typeof client.recipe.get.active.recipe.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/get/active/recipe', keyArgs] as const
}

export function getRecipeGetActiveRecipeQueryOptions(
  options: Parameters<typeof client.recipe.get.active.recipe.get>[0],
) {
  return {
    queryKey: getRecipeGetActiveRecipeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe.get.active.recipe.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeGetActiveRecipe<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeGetActiveRecipeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipe.get.active.recipe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipeGetActiveRecipeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe.get.active.recipe.get({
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

export function usePostRecipeGetSavedStep<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.saved.step.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeGetSavedStepMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostRecipeGetStepNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.step.number.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeGetStepNumberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipePhotosPendingQueryKey() {
  return ['recipe', '/recipe/photos/pending'] as const
}

export function getRecipePhotosPendingQueryOptions(
  options?: Parameters<typeof client.recipe.photos.pending.get>[0],
) {
  return {
    queryKey: getRecipePhotosPendingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe.photos.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipePhotosPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.photos.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.photos.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.photos.pending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipe.photos.pending.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipePhotosPendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.photos.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipePhotosPendingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe.photos.pending.get({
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

export function usePostRecipePostStep<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.post.step.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipePostStepMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe.review.replies>[0]>) {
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
      const { data, error } = await client.recipe.review.replies(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecipeReviewRepliesReplyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review.replies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecipeReviewRepliesReplyIdMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getDeleteRecipeReviewRepliesReplyIdMutationKey() {
  return ['recipe', '/recipe/review/replies/{replyId}', 'DELETE'] as const
}

export function getDeleteRecipeReviewRepliesReplyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe.review.replies>[0]>) {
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
      const { data, error } = await client.recipe.review
        .replies(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecipeReviewRepliesReplyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review.replies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRecipeReviewRepliesReplyIdMutationOptions<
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

export function getRecipeReviewReviewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>,
) {
  return ['recipe', '/recipe/review/{reviewId}', toValue(params)] as const
}

export function getRecipeReviewReviewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe.review>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeReviewReviewIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe
        .review(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeReviewReviewIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe.review>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeReviewReviewIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe
          .review(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>) {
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
      const { data, error } = await client.recipe.review(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecipeReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecipeReviewReviewIdMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getRecipeReviewReviewIdRepliesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/review/{reviewId}/replies', toValue(params), keyArgs] as const
}

export function getRecipeReviewReviewIdRepliesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeReviewReviewIdRepliesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe
        .review(toValue(params))
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeReviewReviewIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeReviewReviewIdRepliesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeReviewReviewIdRepliesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe
          .review(toValue(params))
          .replies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>) {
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
      const { data, error } = await client.recipe
        .review(toValue(params))
        .replies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipeReviewReviewIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.review>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeReviewReviewIdRepliesMutationOptions<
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

export function usePostRecipeScan<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.scan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipe.scan.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.recipe.scan.post>[0]
            options?: Parameters<typeof client.recipe.scan.post>[1]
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
  const mutationDefaults = getPostRecipeScanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipeStepsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.steps>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/steps/{id}', toValue(params), keyArgs] as const
}

export function getRecipeStepsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.steps>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeStepsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipe
        .steps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeStepsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe.steps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeStepsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeStepsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipe
          .steps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{id}', toValue(params), keyArgs] as const
}

export function getRecipeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRecipeIdMutationKey() {
  return ['recipe', '/recipe/{id}', 'DELETE'] as const
}

export function getDeleteRecipeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>) {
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
      const { data, error } = await client.recipe(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecipeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRecipeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipeIdZapQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
) {
  return ['recipe', '/recipe/{id}/zap', toValue(params)] as const
}

export function getRecipeIdZapQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['zap']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeIdZapQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .zap.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeIdZap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeIdZapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['zap']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeIdZapQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .zap.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>) {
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
      const { data, error } = await client.recipe(toValue(params)).feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipeRecipeIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeRecipeIdFeedbackMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getPostRecipeRecipeIdImageMutationKey() {
  return ['recipe', '/recipe/{recipeId}/image', 'POST'] as const
}

export function getPostRecipeRecipeIdImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>) {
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
      const { data, error } = await client.recipe(toValue(params)).image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipeRecipeIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeRecipeIdImageMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getRecipeRecipeIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
) {
  return ['recipe', '/recipe/{recipeId}/images', toValue(params)] as const
}

export function getRecipeRecipeIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdImagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdImagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>) {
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
      const { data, error } = await client.recipe(toValue(params)).note.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipeRecipeIdNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['note']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeRecipeIdNoteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipeRecipeIdNoteNoteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['note']>[0]>,
) {
  return ['recipe', '/recipe/{recipeId}/note/{noteId}', toValue(params), toValue(params2)] as const
}

export function getRecipeRecipeIdNoteNoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['note']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdNoteNoteIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .note(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdNoteNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['note']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdNoteNoteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdNoteNoteIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .note(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['note']>[0]>,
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
      const { data, error } = await client
        .recipe(toValue(params))
        .note(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecipeRecipeIdNoteNoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['note']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecipeRecipeIdNoteNoteIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['note']>[0]>,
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
      const { data, error } = await client
        .recipe(toValue(params))
        .note(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecipeRecipeIdNoteNoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['note']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRecipeRecipeIdNoteNoteIdMutationOptions<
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

export function getRecipeRecipeIdNotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/notes', toValue(params), keyArgs] as const
}

export function getRecipeRecipeIdNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdNotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdNotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .notes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipeRecipeIdPhotosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/photos', toValue(params), keyArgs] as const
}

export function getRecipeRecipeIdPhotosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdPhotosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .photos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdPhotos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdPhotosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdPhotosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .photos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipeRecipeIdRelatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/related', toValue(params), keyArgs] as const
}

export function getRecipeRecipeIdRelatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdRelatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdRelatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdRelatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .related.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipeRecipeIdReviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
) {
  return ['recipe', '/recipe/{recipeId}/review', toValue(params)] as const
}

export function getRecipeRecipeIdReviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['review']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdReviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .review.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdReview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdReviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['review']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdReviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .review.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>) {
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
      const { data, error } = await client.recipe(toValue(params)).review.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipeRecipeIdReview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeRecipeIdReviewMutationOptions<TError, TOnMutateResult>(
    params,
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

export function getRecipeRecipeIdReviewReviewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['review']>[0]>,
) {
  return [
    'recipe',
    '/recipe/{recipeId}/review/{reviewId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRecipeRecipeIdReviewReviewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['review']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdReviewReviewIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .review(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['review']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdReviewReviewIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdReviewReviewIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .review(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['review']>[0]>,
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
      const { data, error } = await client
        .recipe(toValue(params))
        .review(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecipeRecipeIdReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['review']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecipeRecipeIdReviewReviewIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['review']>[0]>,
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
      const { data, error } = await client
        .recipe(toValue(params))
        .review(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecipeRecipeIdReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recipe>['review']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRecipeRecipeIdReviewReviewIdMutationOptions<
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

export function getRecipeRecipeIdReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/reviews', toValue(params), keyArgs] as const
}

export function getRecipeRecipeIdReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdReviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdReviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipeRecipeIdScansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
) {
  return ['recipe', '/recipe/{recipeId}/scans', toValue(params)] as const
}

export function getRecipeRecipeIdScansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: Parameters<ReturnType<typeof client.recipe>['scans']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipeRecipeIdScansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipe(toValue(params))
        .scans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipeRecipeIdScans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipe>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipeRecipeIdScansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipe>['scans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipeRecipeIdScansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipe(toValue(params))
          .scans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesQueryKey(options?: Parameters<typeof client.recipes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes', keyArgs] as const
}

export function getRecipesQueryOptions(options?: Parameters<typeof client.recipes.get>[0]) {
  return {
    queryKey: getRecipesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipes<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
          ReturnType<typeof getRecipesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.get({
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

export function getRecipesRandomQueryKey() {
  return ['recipes', '/recipes/random'] as const
}

export function getRecipesRandomQueryOptions(
  options?: Parameters<typeof client.recipes.random.get>[0],
) {
  return {
    queryKey: getRecipesRandomQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipesRandom<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
          ReturnType<typeof getRecipesRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesRandomQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.random.get({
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

export function getRecipesRavesQueryKey(options?: Parameters<typeof client.recipes.raves.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/raves', keyArgs] as const
}

export function getRecipesRavesQueryOptions(
  options?: Parameters<typeof client.recipes.raves.get>[0],
) {
  return {
    queryKey: getRecipesRavesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.raves.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipesRaves<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.raves.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
          ReturnType<typeof getRecipesRavesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.raves.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesRavesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.raves.get({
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

export function getRecipesRecentviewsQueryKey(
  options?: Parameters<typeof client.recipes.recentviews.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/recentviews', keyArgs] as const
}

export function getRecipesRecentviewsQueryOptions(
  options?: Parameters<typeof client.recipes.recentviews.get>[0],
) {
  return {
    queryKey: getRecipesRecentviewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.recentviews.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipesRecentviews<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.recentviews.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.recentviews.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.recentviews.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.recentviews.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesRecentviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.recentviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesRecentviewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.recentviews.get({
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

export function getRecipesTop25randomQueryKey(
  options?: Parameters<typeof client.recipes.top25random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/top25random', keyArgs] as const
}

export function getRecipesTop25randomQueryOptions(
  options?: Parameters<typeof client.recipes.top25random.get>[0],
) {
  return {
    queryKey: getRecipesTop25randomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.top25random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipesTop25random<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.top25random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.top25random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.top25random.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.top25random.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesTop25randomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.top25random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesTop25randomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.top25random.get({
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

export function getRecipesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}', toValue(params), keyArgs] as const
}

export function getRecipesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRecipesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
