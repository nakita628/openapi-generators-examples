import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetCollectionIdKey(
  params: Parameters<typeof client.collection>[0],
  options?: Parameters<ReturnType<typeof client.collection>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collection', '/collection/{id}', params, keyArgs] as const
}

export function useGetCollectionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.collection>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.collection>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCollectionIdMetaKey(params: Parameters<typeof client.collection>[0]) {
  return ['collection', '/collection/{id}/meta', params] as const
}

export function useGetCollectionIdMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collection>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collection>['meta']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionIdMetaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collection(params).meta.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionIdMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collection>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collection>['meta']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionIdMetaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collection>['meta']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collection(params).meta.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCollectionsKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function useGetCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGrocerylistKey() {
  return ['grocerylist', '/grocerylist'] as const
}

export function useGetGrocerylist<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.grocerylist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGrocerylistKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.grocerylist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGrocerylist<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.grocerylist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGrocerylistKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.grocerylist.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.grocerylist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGrocerylistKey() {
  return ['grocerylist', '/grocerylist', 'DELETE'] as const
}

export function useDeleteGrocerylist<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.grocerylist.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.grocerylist.delete>[0]
      options?: Parameters<typeof client.grocerylist.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGrocerylistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.grocerylist.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.grocerylist.delete>[0]
        options?: Parameters<typeof client.grocerylist.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.grocerylist.delete>[0]
            options?: Parameters<typeof client.grocerylist.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGrocerylistClearcheckedlinesKey() {
  return ['grocerylist', '/grocerylist/clearcheckedlines', 'POST'] as const
}

export function usePostGrocerylistClearcheckedlines<
  TError = Exclude<
    Awaited<ReturnType<typeof client.grocerylist.clearcheckedlines.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.grocerylist.clearcheckedlines.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[0]
      options?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGrocerylistClearcheckedlinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.grocerylist.clearcheckedlines.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[0]
        options?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[0]
            options?: Parameters<typeof client.grocerylist.clearcheckedlines.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.clearcheckedlines.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGrocerylistDepartmentKey() {
  return ['grocerylist', '/grocerylist/department', 'POST'] as const
}

export function usePostGrocerylistDepartment<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.department.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.grocerylist.department.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.grocerylist.department.post>[0]
      options?: Parameters<typeof client.grocerylist.department.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGrocerylistDepartmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.grocerylist.department.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.grocerylist.department.post>[0]
        options?: Parameters<typeof client.grocerylist.department.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.grocerylist.department.post>[0]
            options?: Parameters<typeof client.grocerylist.department.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.department.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGrocerylistItemKey() {
  return ['grocerylist', '/grocerylist/item', 'POST'] as const
}

export function usePostGrocerylistItem<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.item.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.grocerylist.item.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.grocerylist.item.post>[0]
      options?: Parameters<typeof client.grocerylist.item.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGrocerylistItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.grocerylist.item.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.grocerylist.item.post>[0]
        options?: Parameters<typeof client.grocerylist.item.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.grocerylist.item.post>[0]
            options?: Parameters<typeof client.grocerylist.item.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.item.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutGrocerylistItemGuidKey() {
  return ['grocerylist', '/grocerylist/item/{guid}', 'PUT'] as const
}

export function usePutGrocerylistItemGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grocerylist.item>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[0]
        options?: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGrocerylistItemGuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[0]
        options?: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[0]
            options?: Parameters<ReturnType<typeof client.grocerylist.item>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.item(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGrocerylistItemGuidKey() {
  return ['grocerylist', '/grocerylist/item/{guid}', 'DELETE'] as const
}

export function useDeleteGrocerylistItemGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grocerylist.item>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGrocerylistItemGuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.grocerylist.item>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.grocerylist.item>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.item(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGrocerylistLineKey() {
  return ['grocerylist', '/grocerylist/line', 'POST'] as const
}

export function usePostGrocerylistLine<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.line.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.grocerylist.line.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.grocerylist.line.post>[0]
      options?: Parameters<typeof client.grocerylist.line.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGrocerylistLineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.grocerylist.line.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.grocerylist.line.post>[0]
        options?: Parameters<typeof client.grocerylist.line.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.grocerylist.line.post>[0]
            options?: Parameters<typeof client.grocerylist.line.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.line.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGrocerylistRecipeKey() {
  return ['grocerylist', '/grocerylist/recipe', 'POST'] as const
}

export function usePostGrocerylistRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.recipe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.grocerylist.recipe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.grocerylist.recipe.post>[0]
      options?: Parameters<typeof client.grocerylist.recipe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGrocerylistRecipeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.grocerylist.recipe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.grocerylist.recipe.post>[0]
        options?: Parameters<typeof client.grocerylist.recipe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.grocerylist.recipe.post>[0]
            options?: Parameters<typeof client.grocerylist.recipe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.recipe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGrocerylistSyncKey() {
  return ['grocerylist', '/grocerylist/sync', 'POST'] as const
}

export function usePostGrocerylistSync<
  TError = Exclude<Awaited<ReturnType<typeof client.grocerylist.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.grocerylist.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.grocerylist.sync.post>[0]
      options?: Parameters<typeof client.grocerylist.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGrocerylistSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.grocerylist.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.grocerylist.sync.post>[0]
        options?: Parameters<typeof client.grocerylist.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.grocerylist.sync.post>[0]
            options?: Parameters<typeof client.grocerylist.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.grocerylist.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostImageAvatarKey() {
  return ['image', '/image/avatar', 'POST'] as const
}

export function usePostImageAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.image.avatar.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.image.avatar.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.image.avatar.post>[0]
      options?: Parameters<typeof client.image.avatar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImageAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.image.avatar.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.image.avatar.post>[0]
        options?: Parameters<typeof client.image.avatar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.image.avatar.post>[0]
            options?: Parameters<typeof client.image.avatar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.image.avatar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeKey() {
  return ['me', '/me'] as const
}

export function useGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMeKey() {
  return ['me', '/me', 'PUT'] as const
}

export function usePutMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.put>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.me.put>[0]; options?: Parameters<typeof client.me.put>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.me.put>>, { error: null }>['data'],
      TError,
      Key,
      { body: Parameters<typeof client.me.put>[0]; options?: Parameters<typeof client.me.put>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.me.put>[0]
            options?: Parameters<typeof client.me.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMePersonalKey() {
  return ['me', '/me/personal', 'PUT'] as const
}

export function usePutMePersonal<
  TError = Exclude<Awaited<ReturnType<typeof client.me.personal.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.personal.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.me.personal.put>[0]
      options?: Parameters<typeof client.me.personal.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMePersonalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.me.personal.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.me.personal.put>[0]
        options?: Parameters<typeof client.me.personal.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.me.personal.put>[0]
            options?: Parameters<typeof client.me.personal.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.personal.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMePreferencesKey() {
  return ['me', '/me/preferences', 'PUT'] as const
}

export function usePutMePreferences<
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.preferences.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.me.preferences.put>[0]
      options?: Parameters<typeof client.me.preferences.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMePreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.me.preferences.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.me.preferences.put>[0]
        options?: Parameters<typeof client.me.preferences.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.me.preferences.put>[0]
            options?: Parameters<typeof client.me.preferences.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.preferences.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMePreferencesOptionsKey() {
  return ['me', '/me/preferences/options'] as const
}

export function useGetMePreferencesOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.options.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.preferences.options.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.preferences.options.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMePreferencesOptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.me.preferences.options.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.preferences.options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMePreferencesOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.preferences.options.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.preferences.options.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.preferences.options.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMePreferencesOptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.me.preferences.options.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.preferences.options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMeProfileKey() {
  return ['me', '/me/profile', 'PUT'] as const
}

export function usePutMeProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.me.profile.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.profile.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.me.profile.put>[0]
      options?: Parameters<typeof client.me.profile.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMeProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.me.profile.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.me.profile.put>[0]
        options?: Parameters<typeof client.me.profile.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.me.profile.put>[0]
            options?: Parameters<typeof client.me.profile.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.profile.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeSkinnyKey() {
  return ['me', '/me/skinny'] as const
}

export function useGetMeSkinny<
  TError = Exclude<Awaited<ReturnType<typeof client.me.skinny.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.skinny.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMeSkinnyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.skinny.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeSkinny<
  TError = Exclude<Awaited<ReturnType<typeof client.me.skinny.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.skinny.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMeSkinnyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.me.skinny.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.skinny.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRecipeKey() {
  return ['recipe', '/recipe', 'PUT'] as const
}

export function usePutRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.put>[0]
      options?: Parameters<typeof client.recipe.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.recipe.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.put>[0]
        options?: Parameters<typeof client.recipe.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.put>[0]
            options?: Parameters<typeof client.recipe.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecipeKey() {
  return ['recipe', '/recipe', 'POST'] as const
}

export function usePostRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.post>[0]
      options?: Parameters<typeof client.recipe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.recipe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.post>[0]
        options?: Parameters<typeof client.recipe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.post>[0]
            options?: Parameters<typeof client.recipe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeAutocompleteKey(
  options: Parameters<typeof client.recipe.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete', keyArgs] as const
}

export function useGetRecipeAutocomplete<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.recipe.autocomplete.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeAutocompleteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.autocomplete.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeAutocomplete<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.recipe.autocomplete.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeAutocompleteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recipe.autocomplete.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.autocomplete.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeAutocompleteAllKey(
  options: Parameters<typeof client.recipe.autocomplete.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete/all', keyArgs] as const
}

export function useGetRecipeAutocompleteAll<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.recipe.autocomplete.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeAutocompleteAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.autocomplete.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeAutocompleteAll<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.recipe.autocomplete.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeAutocompleteAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recipe.autocomplete.all.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.autocomplete.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeAutocompleteMineKey(
  options: Parameters<typeof client.recipe.autocomplete.mine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/autocomplete/mine', keyArgs] as const
}

export function useGetRecipeAutocompleteMine<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.recipe.autocomplete.mine.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeAutocompleteMineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.autocomplete.mine.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeAutocompleteMine<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.recipe.autocomplete.mine.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeAutocompleteMineKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recipe.autocomplete.mine.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.autocomplete.mine.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeCategoriesKey() {
  return ['recipe', '/recipe/categories'] as const
}

export function useGetRecipeCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRecipeCategoriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recipe.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRecipeCategoriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recipe.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeGetActiveRecipeKey(
  options: Parameters<typeof client.recipe.get.active.recipe.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/get/active/recipe', keyArgs] as const
}

export function useGetRecipeGetActiveRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.recipe.get.active.recipe.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeGetActiveRecipeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.get.active.recipe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeGetActiveRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.recipe.get.active.recipe.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeGetActiveRecipeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recipe.get.active.recipe.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.get.active.recipe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecipeGetSavedStepKey() {
  return ['recipe', '/recipe/get/saved/step', 'POST'] as const
}

export function usePostRecipeGetSavedStep<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.saved.step.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.get.saved.step.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.recipe.get.saved.step.post>[0]
      options: Parameters<typeof client.recipe.get.saved.step.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeGetSavedStepKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.get.saved.step.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.recipe.get.saved.step.post>[0]
        options: Parameters<typeof client.recipe.get.saved.step.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.recipe.get.saved.step.post>[0]
            options: Parameters<typeof client.recipe.get.saved.step.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.get.saved.step.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecipeGetStepNumberKey() {
  return ['recipe', '/recipe/get/step/number', 'POST'] as const
}

export function usePostRecipeGetStepNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.get.step.number.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.get.step.number.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.recipe.get.step.number.post>[0]
      options: Parameters<typeof client.recipe.get.step.number.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeGetStepNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.get.step.number.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.recipe.get.step.number.post>[0]
        options: Parameters<typeof client.recipe.get.step.number.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.recipe.get.step.number.post>[0]
            options: Parameters<typeof client.recipe.get.step.number.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.get.step.number.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipePhotosPendingKey() {
  return ['recipe', '/recipe/photos/pending'] as const
}

export function useGetRecipePhotosPending<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.photos.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.photos.pending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.photos.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipePhotosPendingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recipe.photos.pending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.photos.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipePhotosPending<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.photos.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.photos.pending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.photos.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipePhotosPendingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recipe.photos.pending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.photos.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecipePostStepKey() {
  return ['recipe', '/recipe/post/step', 'POST'] as const
}

export function usePostRecipePostStep<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.post.step.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.post.step.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.recipe.post.step.post>[0]
      options: Parameters<typeof client.recipe.post.step.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipePostStepKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.recipe.post.step.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.recipe.post.step.post>[0]
        options: Parameters<typeof client.recipe.post.step.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.recipe.post.step.post>[0]
            options: Parameters<typeof client.recipe.post.step.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.post.step.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRecipeReviewRepliesReplyIdKey() {
  return ['recipe', '/recipe/review/replies/{replyId}', 'PUT'] as const
}

export function usePutRecipeReviewRepliesReplyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review.replies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeReviewRepliesReplyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.recipe.review.replies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.review
          .replies(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRecipeReviewRepliesReplyIdKey() {
  return ['recipe', '/recipe/review/replies/{replyId}', 'DELETE'] as const
}

export function useDeleteRecipeReviewRepliesReplyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review.replies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRecipeReviewRepliesReplyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review.replies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.recipe.review.replies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.review
          .replies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeReviewReviewIdKey(params: Parameters<typeof client.recipe.review>[0]) {
  return ['recipe', '/recipe/review/{reviewId}', params] as const
}

export function useGetRecipeReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe.review>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeReviewReviewIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.review(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe.review>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeReviewReviewIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.review(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRecipeReviewReviewIdKey() {
  return ['recipe', '/recipe/review/{reviewId}', 'PUT'] as const
}

export function usePutRecipeReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe.review>['put']>[0]
        options?: Parameters<ReturnType<typeof client.recipe.review>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeReviewReviewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe.review>['put']>[0]
        options?: Parameters<ReturnType<typeof client.recipe.review>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.recipe.review>['put']>[0]
            options?: Parameters<ReturnType<typeof client.recipe.review>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.review(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeReviewReviewIdRepliesKey(
  params: Parameters<typeof client.recipe.review>[0],
  options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/review/{reviewId}/replies', params, keyArgs] as const
}

export function useGetRecipeReviewReviewIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeReviewReviewIdRepliesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.review(params).replies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeReviewReviewIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeReviewReviewIdRepliesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.review(params).replies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecipeReviewReviewIdRepliesKey() {
  return ['recipe', '/recipe/review/{reviewId}/replies', 'POST'] as const
}

export function usePostRecipeReviewReviewIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.review>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeReviewReviewIdRepliesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.review>['replies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe.review>['replies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe
          .review(params)
          .replies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecipeScanKey() {
  return ['recipe', '/recipe/scan', 'POST'] as const
}

export function usePostRecipeScan<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.scan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipe.scan.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.recipe.scan.post>[0]
      options?: Parameters<typeof client.recipe.scan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeScanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.recipe.scan.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.recipe.scan.post>[0]
        options?: Parameters<typeof client.recipe.scan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.recipe.scan.post>[0]
            options?: Parameters<typeof client.recipe.scan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.scan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeStepsIdKey(
  params: Parameters<typeof client.recipe.steps>[0],
  options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/steps/{id}', params, keyArgs] as const
}

export function useGetRecipeStepsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.steps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeStepsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.steps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeStepsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe.steps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe.steps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeStepsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe.steps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.steps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeIdKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{id}', params, keyArgs] as const
}

export function useGetRecipeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRecipeIdKey() {
  return ['recipe', '/recipe/{id}', 'DELETE'] as const
}

export function useDeleteRecipeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recipe>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRecipeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recipe>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.recipe>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeIdZapKey(params: Parameters<typeof client.recipe>[0]) {
  return ['recipe', '/recipe/{id}/zap', params] as const
}

export function useGetRecipeIdZap<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['zap']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRecipeIdZapKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).zap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeIdZap<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['zap']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRecipeIdZapKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['zap']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).zap.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecipeRecipeIdFeedbackKey() {
  return ['recipe', '/recipe/{recipeId}/feedback', 'POST'] as const
}

export function usePostRecipeRecipeIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['feedback']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['feedback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeRecipeIdFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['feedback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['feedback']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe(params).feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecipeRecipeIdImageKey() {
  return ['recipe', '/recipe/{recipeId}/image', 'POST'] as const
}

export function usePostRecipeRecipeIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeRecipeIdImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['image']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['image']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe(params).image.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeRecipeIdImagesKey(params: Parameters<typeof client.recipe>[0]) {
  return ['recipe', '/recipe/{recipeId}/images', params] as const
}

export function useGetRecipeRecipeIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecipeRecipeIdNoteKey() {
  return ['recipe', '/recipe/{recipeId}/note', 'POST'] as const
}

export function usePostRecipeRecipeIdNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['note']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['note']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe>['note']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['note']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeRecipeIdNoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['note']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe>['note']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['note']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.recipe>['note']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['note']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe(params).note.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeRecipeIdNoteNoteIdKey(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
) {
  return ['recipe', '/recipe/{recipeId}/note/{noteId}', params, params2] as const
}

export function useGetRecipeRecipeIdNoteNoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdNoteNoteIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).note(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdNoteNoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdNoteNoteIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).note(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRecipeRecipeIdNoteNoteIdKey() {
  return ['recipe', '/recipe/{recipeId}/note/{noteId}', 'PUT'] as const
}

export function usePutRecipeRecipeIdNoteNoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeRecipeIdNoteNoteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe(params).note(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRecipeRecipeIdNoteNoteIdKey() {
  return ['recipe', '/recipe/{recipeId}/note/{noteId}', 'DELETE'] as const
}

export function useDeleteRecipeRecipeIdNoteNoteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['note']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRecipeRecipeIdNoteNoteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['note']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .recipe(params)
          .note(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeRecipeIdNotesKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/notes', params, keyArgs] as const
}

export function useGetRecipeRecipeIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdNotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdNotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeRecipeIdPhotosKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/photos', params, keyArgs] as const
}

export function useGetRecipeRecipeIdPhotos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdPhotosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).photos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdPhotos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['photos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdPhotosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['photos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).photos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeRecipeIdRelatedKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/related', params, keyArgs] as const
}

export function useGetRecipeRecipeIdRelated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdRelatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).related.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdRelated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['related']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdRelatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).related.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeRecipeIdReviewKey(params: Parameters<typeof client.recipe>[0]) {
  return ['recipe', '/recipe/{recipeId}/review', params] as const
}

export function useGetRecipeRecipeIdReview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['review']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdReviewKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).review.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdReview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['review']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdReviewKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).review.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecipeRecipeIdReviewKey() {
  return ['recipe', '/recipe/{recipeId}/review', 'POST'] as const
}

export function usePostRecipeRecipeIdReview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe>['review']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['review']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeRecipeIdReviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['review']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.recipe>['review']['post']>[0]
        options?: Parameters<ReturnType<typeof client.recipe>['review']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.recipe>['review']['post']>[0]
            options?: Parameters<ReturnType<typeof client.recipe>['review']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe(params).review.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeRecipeIdReviewReviewIdKey(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
) {
  return ['recipe', '/recipe/{recipeId}/review/{reviewId}', params, params2] as const
}

export function useGetRecipeRecipeIdReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdReviewReviewIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).review(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdReviewReviewIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).review(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRecipeRecipeIdReviewReviewIdKey() {
  return ['recipe', '/recipe/{recipeId}/review/{reviewId}', 'PUT'] as const
}

export function usePutRecipeRecipeIdReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeRecipeIdReviewReviewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .recipe(params)
          .review(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRecipeRecipeIdReviewReviewIdKey() {
  return ['recipe', '/recipe/{recipeId}/review/{reviewId}', 'DELETE'] as const
}

export function useDeleteRecipeRecipeIdReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  params2: Parameters<ReturnType<typeof client.recipe>['review']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRecipeRecipeIdReviewReviewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.recipe>['review']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.recipe>['review']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .recipe(params)
          .review(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeRecipeIdReviewsKey(
  params: Parameters<typeof client.recipe>[0],
  options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipe', '/recipe/{recipeId}/reviews', params, keyArgs] as const
}

export function useGetRecipeRecipeIdReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['reviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeRecipeIdScansKey(params: Parameters<typeof client.recipe>[0]) {
  return ['recipe', '/recipe/{recipeId}/scans', params] as const
}

export function useGetRecipeRecipeIdScans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['scans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdScansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).scans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeRecipeIdScans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipe>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipe>['scans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeRecipeIdScansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipe>['scans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe(params).scans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipesKey(options?: Parameters<typeof client.recipes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes', keyArgs] as const
}

export function useGetRecipes<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipes<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recipes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipesRandomKey() {
  return ['recipes', '/recipes/random'] as const
}

export function useGetRecipesRandom<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.random.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRecipesRandomKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.random.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipesRandom<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.random.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRecipesRandomKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.random.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipesRavesKey(options?: Parameters<typeof client.recipes.raves.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/raves', keyArgs] as const
}

export function useGetRecipesRaves<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.raves.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.raves.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesRavesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.raves.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipesRaves<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.raves.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.raves.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesRavesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recipes.raves.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.raves.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipesRecentviewsKey(
  options?: Parameters<typeof client.recipes.recentviews.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/recentviews', keyArgs] as const
}

export function useGetRecipesRecentviews<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.recentviews.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.recentviews.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.recentviews.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesRecentviewsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recipes.recentviews.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.recentviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipesRecentviews<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.recentviews.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.recentviews.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.recentviews.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesRecentviewsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recipes.recentviews.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.recentviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipesTop25randomKey(
  options?: Parameters<typeof client.recipes.top25random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/top25random', keyArgs] as const
}

export function useGetRecipesTop25random<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.top25random.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.top25random.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.top25random.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesTop25randomKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.recipes.top25random.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.top25random.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipesTop25random<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.top25random.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recipes.top25random.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipes.top25random.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesTop25randomKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.recipes.top25random.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes.top25random.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipesIdKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}', params, keyArgs] as const
}

export function useGetRecipesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recipes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recipes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
