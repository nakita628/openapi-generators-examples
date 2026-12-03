import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getFileStorageKey() {
  return ['file-storage'] as const
}

export function getGetFileStorageDriveGroupsKey(
  options: Parameters<(typeof client)['file-storage']['drive-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/drive-groups', keyArgs] as const
}

export function useGetFileStorageDriveGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['file-storage']['drive-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageDriveGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']['drive-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageDriveGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['file-storage']['drive-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageDriveGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']['drive-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFileStorageDriveGroupsKey() {
  return ['file-storage', '/file-storage/drive-groups', 'POST'] as const
}

export function usePostFileStorageDriveGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageDriveGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[0]
        options: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[0]
            options: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']['drive-groups'].post(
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

export function getGetFileStorageDriveGroupsIdKey(
  params: Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/drive-groups/{id}', params, keyArgs] as const
}

export function useGetFileStorageDriveGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageDriveGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']
          ['drive-groups'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageDriveGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageDriveGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']
          ['drive-groups'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFileStorageDriveGroupsIdKey() {
  return ['file-storage', '/file-storage/drive-groups/{id}', 'DELETE'] as const
}

export function useDeleteFileStorageDriveGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFileStorageDriveGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']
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
              ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          ['drive-groups'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFileStorageDriveGroupsIdKey() {
  return ['file-storage', '/file-storage/drive-groups/{id}', 'PATCH'] as const
}

export function usePatchFileStorageDriveGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFileStorageDriveGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>[1]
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
              ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          ['drive-groups'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileStorageDrivesKey(
  options: Parameters<(typeof client)['file-storage']['drives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/drives', keyArgs] as const
}

export function useGetFileStorageDrives<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['file-storage']['drives']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageDrivesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].drives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageDrives<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['file-storage']['drives']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageDrivesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].drives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFileStorageDrivesKey() {
  return ['file-storage', '/file-storage/drives', 'POST'] as const
}

export function usePostFileStorageDrives<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drives']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-storage']['drives']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['drives']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageDrivesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['drives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-storage']['drives']['post']>[0]
        options: Parameters<(typeof client)['file-storage']['drives']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-storage']['drives']['post']>[0]
            options: Parameters<(typeof client)['file-storage']['drives']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage'].drives.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileStorageDrivesIdKey(
  params: Parameters<(typeof client)['file-storage']['drives']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/drives/{id}', params, keyArgs] as const
}

export function useGetFileStorageDrivesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drives']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageDrivesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].drives(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageDrivesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drives']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageDrivesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].drives(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFileStorageDrivesIdKey() {
  return ['file-storage', '/file-storage/drives/{id}', 'DELETE'] as const
}

export function useDeleteFileStorageDrivesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drives']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFileStorageDrivesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          .drives(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFileStorageDrivesIdKey() {
  return ['file-storage', '/file-storage/drives/{id}', 'PATCH'] as const
}

export function usePatchFileStorageDrivesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drives']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFileStorageDrivesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          .drives(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileStorageFilesKey(
  options: Parameters<(typeof client)['file-storage']['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/files', keyArgs] as const
}

export function useGetFileStorageFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['file-storage']['files']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageFilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['file-storage']['files']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageFilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFileStorageFilesKey() {
  return ['file-storage', '/file-storage/files', 'POST'] as const
}

export function usePostFileStorageFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-storage']['files']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['files']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['files']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-storage']['files']['post']>[0]
        options: Parameters<(typeof client)['file-storage']['files']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-storage']['files']['post']>[0]
            options: Parameters<(typeof client)['file-storage']['files']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage'].files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileStorageFilesSearchKey() {
  return ['file-storage', '/file-storage/files/search', 'POST'] as const
}

export function usePostFileStorageFilesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['files']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-storage']['files']['search']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['files']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageFilesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['files']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-storage']['files']['search']['post']>[0]
        options: Parameters<(typeof client)['file-storage']['files']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-storage']['files']['search']['post']>[0]
            options: Parameters<(typeof client)['file-storage']['files']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage'].files.search.post(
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

export function getGetFileStorageFilesIdKey(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/files/{id}', params, keyArgs] as const
}

export function useGetFileStorageFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageFilesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageFilesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFileStorageFilesIdKey() {
  return ['file-storage', '/file-storage/files/{id}', 'DELETE'] as const
}

export function useDeleteFileStorageFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFileStorageFilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          .files(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFileStorageFilesIdKey() {
  return ['file-storage', '/file-storage/files/{id}', 'PATCH'] as const
}

export function usePatchFileStorageFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFileStorageFilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          .files(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileStorageFilesIdDownloadKey(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/files/{id}/download', params, keyArgs] as const
}

export function useGetFileStorageFilesIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageFilesIdDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']
          .files(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageFilesIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageFilesIdDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']
          .files(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFileStorageFoldersKey() {
  return ['file-storage', '/file-storage/folders', 'POST'] as const
}

export function usePostFileStorageFolders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['folders']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-storage']['folders']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['folders']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['folders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-storage']['folders']['post']>[0]
        options: Parameters<(typeof client)['file-storage']['folders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-storage']['folders']['post']>[0]
            options: Parameters<(typeof client)['file-storage']['folders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage'].folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileStorageFoldersIdKey(
  params: Parameters<(typeof client)['file-storage']['folders']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/folders/{id}', params, keyArgs] as const
}

export function useGetFileStorageFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['folders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageFoldersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['folders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageFoldersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage'].folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFileStorageFoldersIdKey() {
  return ['file-storage', '/file-storage/folders/{id}', 'DELETE'] as const
}

export function useDeleteFileStorageFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFileStorageFoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          .folders(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFileStorageFoldersIdKey() {
  return ['file-storage', '/file-storage/folders/{id}', 'PATCH'] as const
}

export function usePatchFileStorageFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFileStorageFoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[0]
            options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          .folders(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileStorageFoldersIdCopyKey() {
  return ['file-storage', '/file-storage/folders/{id}/copy', 'POST'] as const
}

export function usePostFileStorageFoldersIdCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageFoldersIdCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']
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
              ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          .folders(params)
          .copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFileStorageSharedLinksKey(
  options: Parameters<(typeof client)['file-storage']['shared-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/shared-links', keyArgs] as const
}

export function useGetFileStorageSharedLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['file-storage']['shared-links']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageSharedLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']['shared-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageSharedLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['file-storage']['shared-links']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageSharedLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']['shared-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFileStorageSharedLinksKey() {
  return ['file-storage', '/file-storage/shared-links', 'POST'] as const
}

export function usePostFileStorageSharedLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-storage']['shared-links']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['shared-links']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageSharedLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-storage']['shared-links']['post']>[0]
        options: Parameters<(typeof client)['file-storage']['shared-links']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-storage']['shared-links']['post']>[0]
            options: Parameters<(typeof client)['file-storage']['shared-links']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']['shared-links'].post(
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

export function getGetFileStorageSharedLinksIdKey(
  params: Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/shared-links/{id}', params, keyArgs] as const
}

export function useGetFileStorageSharedLinksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageSharedLinksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']
          ['shared-links'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageSharedLinksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageSharedLinksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']
          ['shared-links'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFileStorageSharedLinksIdKey() {
  return ['file-storage', '/file-storage/shared-links/{id}', 'DELETE'] as const
}

export function useDeleteFileStorageSharedLinksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['shared-links']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFileStorageSharedLinksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['shared-links']>['delete']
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
              ReturnType<(typeof client)['file-storage']['shared-links']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-storage']['shared-links']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          ['shared-links'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFileStorageSharedLinksIdKey() {
  return ['file-storage', '/file-storage/shared-links/{id}', 'PATCH'] as const
}

export function usePatchFileStorageSharedLinksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFileStorageSharedLinksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>[0]
        options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>[1]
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
              ReturnType<(typeof client)['file-storage']['shared-links']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-storage']['shared-links']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          ['shared-links'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileStorageUploadSessionsKey() {
  return ['file-storage', '/file-storage/upload-sessions', 'POST'] as const
}

export function usePostFileStorageUploadSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['upload-sessions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['upload-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageUploadSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-storage']['upload-sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[0]
        options: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[0]
            options: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']['upload-sessions'].post(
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

export function getGetFileStorageUploadSessionsIdKey(
  params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/upload-sessions/{id}', params, keyArgs] as const
}

export function useGetFileStorageUploadSessionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageUploadSessionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']
          ['upload-sessions'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileStorageUploadSessionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileStorageUploadSessionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-storage']
          ['upload-sessions'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFileStorageUploadSessionsIdKey() {
  return ['file-storage', '/file-storage/upload-sessions/{id}', 'PUT'] as const
}

export function usePutFileStorageUploadSessionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFileStorageUploadSessionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']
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
              ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          ['upload-sessions'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFileStorageUploadSessionsIdKey() {
  return ['file-storage', '/file-storage/upload-sessions/{id}', 'DELETE'] as const
}

export function useDeleteFileStorageUploadSessionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFileStorageUploadSessionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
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
              ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          ['upload-sessions'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileStorageUploadSessionsIdFinishKey() {
  return ['file-storage', '/file-storage/upload-sessions/{id}/finish', 'POST'] as const
}

export function usePostFileStorageUploadSessionsIdFinish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileStorageUploadSessionsIdFinishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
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
              ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-storage']
          ['upload-sessions'](params)
          .finish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
