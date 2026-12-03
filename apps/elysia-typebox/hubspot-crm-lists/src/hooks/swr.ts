import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmLists202609Key(
  options?: Parameters<(typeof client.crm.lists)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09', keyArgs] as const
}

export function useGetCrmLists202609<
  TError = Exclude<Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.lists)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609<
  TError = Exclude<Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.lists)['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmLists202609Key() {
  return ['crm', '/crm/lists/2026-09', 'POST'] as const
}

export function usePostCrmLists202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmLists202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.lists)['2026-09']['post']>[0]
        options?: Parameters<(typeof client.crm.lists)['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.lists)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.crm.lists)['2026-09']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmLists202609FoldersKey(
  options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/folders', keyArgs] as const
}

export function useGetCrmLists202609Folders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609FoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09'].folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609Folders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609FoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09'].folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmLists202609FoldersKey() {
  return ['crm', '/crm/lists/2026-09/folders', 'POST'] as const
}

export function usePostCrmLists202609Folders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmLists202609FoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[0]
        options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[0]
            options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'].folders.post(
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

export function getPutCrmLists202609FoldersMoveListKey() {
  return ['crm', '/crm/lists/2026-09/folders/move-list', 'PUT'] as const
}

export function usePutCrmLists202609FoldersMoveList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609FoldersMoveListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>[0]
        options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>[0]
            options?: Parameters<
              (typeof client.crm.lists)['2026-09']['folders']['move-list']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'].folders['move-list'].put(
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

export function getDeleteCrmLists202609FoldersFolderIdKey() {
  return ['crm', '/crm/lists/2026-09/folders/{folderId}', 'DELETE'] as const
}

export function useDeleteCrmLists202609FoldersFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmLists202609FoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09']
          .folders(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCrmLists202609FoldersFolderIdMoveNewParentFolderIdKey() {
  return ['crm', '/crm/lists/2026-09/folders/{folderId}/move/{newParentFolderId}', 'PUT'] as const
}

export function usePutCrmLists202609FoldersFolderIdMoveNewParentFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609FoldersFolderIdMoveNewParentFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09']
          .folders(params)
          .move(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCrmLists202609FoldersFolderIdRenameKey() {
  return ['crm', '/crm/lists/2026-09/folders/{folderId}/rename', 'PUT'] as const
}

export function usePutCrmLists202609FoldersFolderIdRename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609FoldersFolderIdRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09']
          .folders(params)
          .rename.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmLists202609IdmappingKey(
  options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/idmapping', keyArgs] as const
}

export function useGetCrmLists202609Idmapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609IdmappingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09'].idmapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609Idmapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609IdmappingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09'].idmapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmLists202609IdmappingKey() {
  return ['crm', '/crm/lists/2026-09/idmapping', 'POST'] as const
}

export function usePostCrmLists202609Idmapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmLists202609IdmappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[0]
        options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[0]
            options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'].idmapping.post(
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

export function getGetCrmLists202609ObjectTypeIdObjectTypeIdNameListNameKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']['object-type-id']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/lists/2026-09/object-type-id/{objectTypeId}/name/{listName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCrmLists202609ObjectTypeIdObjectTypeIdNameListName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['object-type-id']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ObjectTypeIdObjectTypeIdNameListNameKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09']
          ['object-type-id'](params)
          .name(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609ObjectTypeIdObjectTypeIdNameListName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['object-type-id']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ObjectTypeIdObjectTypeIdNameListNameKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09']
          ['object-type-id'](params)
          .name(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmLists202609RecordsMembershipsBatchReadKey() {
  return ['crm', '/crm/lists/2026-09/records/memberships/batch/read', 'POST'] as const
}

export function usePostCrmLists202609RecordsMembershipsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmLists202609RecordsMembershipsBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists[
          '2026-09'
        ].records.memberships.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmLists202609RecordsObjectTypeIdRecordIdMembershipsKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']['records']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>[0],
) {
  return [
    'crm',
    '/crm/lists/2026-09/records/{objectTypeId}/{recordId}/memberships',
    params,
    params2,
  ] as const
}

export function useGetCrmLists202609RecordsObjectTypeIdRecordIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['records']>
        >['memberships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['records']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']['records']>
            >['memberships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>['memberships']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609RecordsObjectTypeIdRecordIdMembershipsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']['records']>
            >['memberships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09']
          .records(params)(params2)
          .memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609RecordsObjectTypeIdRecordIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['records']>
        >['memberships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['records']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']['records']>
            >['memberships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>['memberships']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609RecordsObjectTypeIdRecordIdMembershipsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']['records']>
            >['memberships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09']
          .records(params)(params2)
          .memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmLists202609SearchKey() {
  return ['crm', '/crm/lists/2026-09/search', 'POST'] as const
}

export function usePostCrmLists202609Search<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmLists202609SearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[0]
        options?: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[0]
            options?: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'].search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmLists202609ListIdKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/{listId}', params, keyArgs] as const
}

export function useGetCrmLists202609ListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609ListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.lists['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmLists202609ListIdKey() {
  return ['crm', '/crm/lists/2026-09/{listId}', 'DELETE'] as const
}

export function useDeleteCrmLists202609ListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmLists202609ListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params).delete(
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

export function getGetCrmLists202609ListIdMembershipsKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/{listId}/memberships', params, keyArgs] as const
}

export function useGetCrmLists202609ListIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.lists['2026-09'](params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609ListIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.lists['2026-09'](params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmLists202609ListIdMembershipsKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships', 'DELETE'] as const
}

export function useDeleteCrmLists202609ListIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmLists202609ListIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params).memberships.delete(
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

export function getPutCrmLists202609ListIdMembershipsAddKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/add', 'PUT'] as const
}

export function usePutCrmLists202609ListIdMembershipsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609ListIdMembershipsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params).memberships.add.put(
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

export function getPutCrmLists202609ListIdMembershipsAddAndRemoveKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/add-and-remove', 'PUT'] as const
}

export function usePutCrmLists202609ListIdMembershipsAddAndRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609ListIdMembershipsAddAndRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                (typeof client.crm.lists)['2026-09']
              >['memberships']['add-and-remove']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.lists)['2026-09']
              >['memberships']['add-and-remove']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params).memberships[
          'add-and-remove'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCrmLists202609ListIdMembershipsAddFromSourceListIdKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/add-from/{sourceListId}', 'PUT'] as const
}

export function usePutCrmLists202609ListIdMembershipsAddFromSourceListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609ListIdMembershipsAddFromSourceListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params)
          .memberships['add-from'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmLists202609ListIdMembershipsJoinOrderKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/join-order', params, keyArgs] as const
}

export function useGetCrmLists202609ListIdMembershipsJoinOrder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdMembershipsJoinOrderKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.lists['2026-09'](params).memberships['join-order'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609ListIdMembershipsJoinOrder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdMembershipsJoinOrderKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.lists['2026-09'](params).memberships['join-order'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmLists202609ListIdMembershipsRemoveKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/remove', 'PUT'] as const
}

export function usePutCrmLists202609ListIdMembershipsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609ListIdMembershipsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params).memberships.remove.put(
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

export function getPutCrmLists202609ListIdRestoreKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/restore', 'PUT'] as const
}

export function usePutCrmLists202609ListIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609ListIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params).restore.put(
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

export function getGetCrmLists202609ListIdScheduleConversionKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
) {
  return ['crm', '/crm/lists/2026-09/{listId}/schedule-conversion', params] as const
}

export function useGetCrmLists202609ListIdScheduleConversion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdScheduleConversionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.lists['2026-09'](params)['schedule-conversion'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609ListIdScheduleConversion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdScheduleConversionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.lists['2026-09'](params)['schedule-conversion'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmLists202609ListIdScheduleConversionKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/schedule-conversion', 'PUT'] as const
}

export function usePutCrmLists202609ListIdScheduleConversion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609ListIdScheduleConversionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params)[
          'schedule-conversion'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmLists202609ListIdScheduleConversionKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/schedule-conversion', 'DELETE'] as const
}

export function useDeleteCrmLists202609ListIdScheduleConversion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmLists202609ListIdScheduleConversionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params)[
          'schedule-conversion'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmLists202609ListIdSizeAndEditsHistoryBetweenKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/lists/2026-09/{listId}/size-and-edits-history/between',
    params,
    keyArgs,
  ] as const
}

export function useGetCrmLists202609ListIdSizeAndEditsHistoryBetween<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.lists)['2026-09']
            >['size-and-edits-history']['between']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdSizeAndEditsHistoryBetweenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.lists)['2026-09']
            >['size-and-edits-history']['between']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.lists['2026-09'](params)['size-and-edits-history'].between.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLists202609ListIdSizeAndEditsHistoryBetween<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.lists)['2026-09']
            >['size-and-edits-history']['between']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLists202609ListIdSizeAndEditsHistoryBetweenKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.lists)['2026-09']
            >['size-and-edits-history']['between']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.lists['2026-09'](params)['size-and-edits-history'].between.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmLists202609ListIdUpdateListFiltersKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/update-list-filters', 'PUT'] as const
}

export function usePutCrmLists202609ListIdUpdateListFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609ListIdUpdateListFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params)[
          'update-list-filters'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCrmLists202609ListIdUpdateListNameKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/update-list-name', 'PUT'] as const
}

export function usePutCrmLists202609ListIdUpdateListName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmLists202609ListIdUpdateListNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.lists['2026-09'](params)['update-list-name'].put(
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
