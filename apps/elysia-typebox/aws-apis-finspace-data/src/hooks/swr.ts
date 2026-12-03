import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getDatasetsKey() {
  return ['datasets'] as const
}

export function getDatasetsv2Key() {
  return ['datasetsv2'] as const
}

export function getPermissionGroupKey() {
  return ['permission-group'] as const
}

export function getPermissionGroupMaxResultsKey() {
  return ['permission-group#maxResults'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUserMaxResultsKey() {
  return ['user#maxResults'] as const
}

export function getWorkingLocationV1Key() {
  return ['workingLocationV1'] as const
}

export function getPostPermissionGroupPermissionGroupIdUsersUserIdKey() {
  return [
    'permission-group',
    '/permission-group/{permissionGroupId}/users/{userId}',
    'POST',
  ] as const
}

export function usePostPermissionGroupPermissionGroupIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['permission-group']>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPermissionGroupPermissionGroupIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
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
              ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['permission-group'](params)
          .users(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePermissionGroupPermissionGroupIdUsersUserIdKey() {
  return [
    'permission-group',
    '/permission-group/{permissionGroupId}/users/{userId}',
    'DELETE',
  ] as const
}

export function useDeletePermissionGroupPermissionGroupIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['permission-group']>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePermissionGroupPermissionGroupIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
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
              ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['permission-group'](params)
          .users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatasetsDatasetIdChangesetsv2Key(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets/{datasetId}/changesetsv2', params, keyArgs] as const
}

export function useGetDatasetsDatasetIdChangesetsv2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdChangesetsv2Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasets(params).changesetsv2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatasetsDatasetIdChangesetsv2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdChangesetsv2Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasets(params).changesetsv2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatasetsDatasetIdChangesetsv2Key() {
  return ['datasets', '/datasets/{datasetId}/changesetsv2', 'POST'] as const
}

export function usePostDatasetsDatasetIdChangesetsv2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[0]
        options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatasetsDatasetIdChangesetsv2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[0]
        options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[0]
            options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .datasets(params)
          .changesetsv2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatasetsDatasetIdDataviewsv2Key(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets/{datasetId}/dataviewsv2', params, keyArgs] as const
}

export function useGetDatasetsDatasetIdDataviewsv2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdDataviewsv2Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasets(params).dataviewsv2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatasetsDatasetIdDataviewsv2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdDataviewsv2Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasets(params).dataviewsv2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatasetsDatasetIdDataviewsv2Key() {
  return ['datasets', '/datasets/{datasetId}/dataviewsv2', 'POST'] as const
}

export function usePostDatasetsDatasetIdDataviewsv2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[0]
        options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatasetsDatasetIdDataviewsv2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[0]
        options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[0]
            options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .datasets(params)
          .dataviewsv2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatasetsv2Key(options?: Parameters<typeof client.datasetsv2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasetsv2', '/datasetsv2', keyArgs] as const
}

export function useGetDatasetsv2<
  TError = Exclude<Awaited<ReturnType<typeof client.datasetsv2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.datasetsv2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsv2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasetsv2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatasetsv2<
  TError = Exclude<Awaited<ReturnType<typeof client.datasetsv2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.datasetsv2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsv2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasetsv2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatasetsv2Key() {
  return ['datasetsv2', '/datasetsv2', 'POST'] as const
}

export function usePostDatasetsv2<
  TError = Exclude<Awaited<ReturnType<typeof client.datasetsv2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.datasetsv2.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.datasetsv2.post>[0]
      options?: Parameters<typeof client.datasetsv2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatasetsv2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.datasetsv2.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.datasetsv2.post>[0]
        options?: Parameters<typeof client.datasetsv2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.datasetsv2.post>[0]
            options?: Parameters<typeof client.datasetsv2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.datasetsv2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPermissionGroupKey() {
  return ['permission-group', '/permission-group', 'POST'] as const
}

export function usePostPermissionGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['permission-group']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['permission-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['permission-group']['post']>[0]
      options?: Parameters<(typeof client)['permission-group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPermissionGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['permission-group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['permission-group']['post']>[0]
        options?: Parameters<(typeof client)['permission-group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['permission-group']['post']>[0]
            options?: Parameters<(typeof client)['permission-group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['permission-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserKey() {
  return ['user', '/user', 'POST'] as const
}

export function usePostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.post>[0]
      options?: Parameters<typeof client.user.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.post>[0]
        options?: Parameters<typeof client.user.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.post>[0]
            options?: Parameters<typeof client.user.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatasetsv2DatasetIdKey(params: Parameters<typeof client.datasetsv2>[0]) {
  return ['datasetsv2', '/datasetsv2/{datasetId}', params] as const
}

export function useGetDatasetsv2DatasetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.datasetsv2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsv2DatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasetsv2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatasetsv2DatasetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.datasetsv2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsv2DatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasetsv2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDatasetsv2DatasetIdKey() {
  return ['datasetsv2', '/datasetsv2/{datasetId}', 'PUT'] as const
}

export function usePutDatasetsv2DatasetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.datasetsv2>['put']>[0]
        options?: Parameters<ReturnType<typeof client.datasetsv2>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDatasetsv2DatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.datasetsv2>['put']>[0]
        options?: Parameters<ReturnType<typeof client.datasetsv2>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.datasetsv2>['put']>[0]
            options?: Parameters<ReturnType<typeof client.datasetsv2>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.datasetsv2(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDatasetsv2DatasetIdKey() {
  return ['datasetsv2', '/datasetsv2/{datasetId}', 'DELETE'] as const
}

export function useDeleteDatasetsv2DatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDatasetsv2DatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.datasetsv2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPermissionGroupPermissionGroupIdKey(
  params: Parameters<(typeof client)['permission-group']>[0],
) {
  return ['permission-group', '/permission-group/{permissionGroupId}', params] as const
}

export function useGetPermissionGroupPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['permission-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPermissionGroupPermissionGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['permission-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPermissionGroupPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['permission-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPermissionGroupPermissionGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['permission-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPermissionGroupPermissionGroupIdKey() {
  return ['permission-group', '/permission-group/{permissionGroupId}', 'PUT'] as const
}

export function usePutPermissionGroupPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPermissionGroupPermissionGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['permission-group'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePermissionGroupPermissionGroupIdKey() {
  return ['permission-group', '/permission-group/{permissionGroupId}', 'DELETE'] as const
}

export function useDeletePermissionGroupPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePermissionGroupPermissionGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['permission-group'](params).delete(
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

export function getPostUserUserIdDisableKey() {
  return ['user', '/user/{userId}/disable', 'POST'] as const
}

export function usePostUserUserIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['disable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user>['disable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserUserIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user>['disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user>['disable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.user>['disable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user(params).disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserUserIdEnableKey() {
  return ['user', '/user/{userId}/enable', 'POST'] as const
}

export function usePostUserUserIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['enable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user>['enable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserUserIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user>['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user>['enable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.user>['enable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user(params).enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatasetsDatasetIdChangesetsv2ChangesetIdKey(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
) {
  return ['datasets', '/datasets/{datasetId}/changesetsv2/{changesetId}', params, params2] as const
}

export function useGetDatasetsDatasetIdChangesetsv2ChangesetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdChangesetsv2ChangesetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .datasets(params)
          .changesetsv2(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatasetsDatasetIdChangesetsv2ChangesetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdChangesetsv2ChangesetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .datasets(params)
          .changesetsv2(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDatasetsDatasetIdChangesetsv2ChangesetIdKey() {
  return ['datasets', '/datasets/{datasetId}/changesetsv2/{changesetId}', 'PUT'] as const
}

export function usePutDatasetsDatasetIdChangesetsv2ChangesetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDatasetsDatasetIdChangesetsv2ChangesetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']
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
              ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .datasets(params)
          .changesetsv2(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatasetsDatasetIdDataviewsv2DataviewIdKey(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
) {
  return ['datasets', '/datasets/{datasetId}/dataviewsv2/{dataviewId}', params, params2] as const
}

export function useGetDatasetsDatasetIdDataviewsv2DataviewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdDataviewsv2DataviewIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .datasets(params)
          .dataviewsv2(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatasetsDatasetIdDataviewsv2DataviewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdDataviewsv2DataviewIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .datasets(params)
          .dataviewsv2(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsKey() {
  return [
    'datasets',
    '/datasets/{datasetId}/dataviewsv2/{dataviewId}/external-access-details',
    'POST',
  ] as const
}

export function usePostDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.datasets>['dataviewsv2']
        >['external-access-details']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.datasets>['dataviewsv2']
            >['external-access-details']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.datasets>['dataviewsv2']
          >['external-access-details']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.datasets>['dataviewsv2']
          >['external-access-details']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.datasets>['dataviewsv2']
            >['external-access-details']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.datasets>['dataviewsv2']
          >['external-access-details']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.datasets>['dataviewsv2']
          >['external-access-details']['post']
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
                ReturnType<typeof client.datasets>['dataviewsv2']
              >['external-access-details']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.datasets>['dataviewsv2']
              >['external-access-details']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .datasets(params)
          .dataviewsv2(params2)
          ['external-access-details'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCredentialsProgrammaticEnvironmentIdKey(
  options: Parameters<(typeof client.credentials)['programmatic#environmentId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credentials', '/credentials/programmatic#environmentId', keyArgs] as const
}

export function useGetCredentialsProgrammaticEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.credentials)['programmatic#environmentId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsProgrammaticEnvironmentIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.credentials['programmatic#environmentId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCredentialsProgrammaticEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.credentials)['programmatic#environmentId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsProgrammaticEnvironmentIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.credentials['programmatic#environmentId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserUserIdKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}', params] as const
}

export function useGetUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserUserIdKey() {
  return ['user', '/user/{userId}', 'PUT'] as const
}

export function usePutUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkingLocationV1Key() {
  return ['workingLocationV1', '/workingLocationV1', 'POST'] as const
}

export function usePostWorkingLocationV1<
  TError = Exclude<Awaited<ReturnType<typeof client.workingLocationV1.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.workingLocationV1.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.workingLocationV1.post>[0]
      options?: Parameters<typeof client.workingLocationV1.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkingLocationV1Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.workingLocationV1.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.workingLocationV1.post>[0]
        options?: Parameters<typeof client.workingLocationV1.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.workingLocationV1.post>[0]
            options?: Parameters<typeof client.workingLocationV1.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.workingLocationV1.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPermissionGroupMaxResultsKey(
  options: Parameters<(typeof client)['permission-group#maxResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permission-group#maxResults', '/permission-group#maxResults', keyArgs] as const
}

export function useGetPermissionGroupMaxResults<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['permission-group#maxResults']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPermissionGroupMaxResultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['permission-group#maxResults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPermissionGroupMaxResults<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['permission-group#maxResults']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPermissionGroupMaxResultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['permission-group#maxResults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserUserIdPermissionGroupsMaxResultsKey(
  params: Parameters<typeof client.user>[0],
  options: Parameters<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/permission-groups#maxResults', params, keyArgs] as const
}

export function useGetUserUserIdPermissionGroupsMaxResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdPermissionGroupsMaxResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .user(params)
          ['permission-groups#maxResults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUserIdPermissionGroupsMaxResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdPermissionGroupsMaxResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .user(params)
          ['permission-groups#maxResults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserMaxResultsKey(
  options: Parameters<(typeof client)['user#maxResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user#maxResults', '/user#maxResults', keyArgs] as const
}

export function useGetUserMaxResults<
  TError = Exclude<Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['user#maxResults']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserMaxResultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['user#maxResults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserMaxResults<
  TError = Exclude<Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['user#maxResults']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserMaxResultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['user#maxResults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPermissionGroupPermissionGroupIdUsersMaxResultsKey(
  params: Parameters<(typeof client)['permission-group']>[0],
  options: Parameters<
    ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'permission-group',
    '/permission-group/{permissionGroupId}/users#maxResults',
    params,
    keyArgs,
  ] as const
}

export function useGetPermissionGroupPermissionGroupIdUsersMaxResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPermissionGroupPermissionGroupIdUsersMaxResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['permission-group'](params)['users#maxResults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPermissionGroupPermissionGroupIdUsersMaxResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPermissionGroupPermissionGroupIdUsersMaxResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['permission-group'](params)['users#maxResults'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserUserIdPasswordKey() {
  return ['user', '/user/{userId}/password', 'POST'] as const
}

export function usePostUserUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['password']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user>['password']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserUserIdPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user>['password']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user>['password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user>['password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.user>['password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user(params).password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
