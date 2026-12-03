import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKeysKey() {
  return ['api_keys'] as const
}

export function getConsumptionHistoryKey() {
  return ['consumption_history'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getGetApiKeysKey() {
  return ['api_keys', '/api_keys'] as const
}

export function useGetApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiKeysKey() {
  return ['api_keys', '/api_keys', 'POST'] as const
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api_keys.post>[0]
      options?: Parameters<typeof client.api_keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api_keys.post>[0]
        options?: Parameters<typeof client.api_keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api_keys.post>[0]
            options?: Parameters<typeof client.api_keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiKeysKeyIdKey() {
  return ['api_keys', '/api_keys/{key_id}', 'DELETE'] as const
}

export function useDeleteApiKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api_keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdOperationsOperationIdKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['operations']>[0],
) {
  return ['projects', '/projects/{project_id}/operations/{operation_id}', params, params2] as const
}

export function useGetProjectsProjectIdOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdOperationsOperationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).operations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdOperationsOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdOperationsOperationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).operations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function useGetProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.projects.post>[0]
        options?: Parameters<typeof client.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsSharedKey(
  options?: Parameters<typeof client.projects.shared.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/shared', keyArgs] as const
}

export function useGetProjectsShared<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.shared.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.shared.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.shared.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsSharedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.projects.shared.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.shared.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsShared<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.shared.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.shared.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.shared.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsSharedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.projects.shared.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.shared.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_id}', params] as const
}

export function useGetProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdKey() {
  return ['projects', '/projects/{project_id}', 'DELETE'] as const
}

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProjectsProjectIdKey() {
  return ['projects', '/projects/{project_id}', 'PATCH'] as const
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdOperationsKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/operations', params, keyArgs] as const
}

export function useGetProjectsProjectIdOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdPermissionsKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_id}/permissions', params] as const
}

export function useGetProjectsProjectIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdPermissionsKey() {
  return ['projects', '/projects/{project_id}/permissions', 'POST'] as const
}

export function usePostProjectsProjectIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['permissions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdPermissionsPermissionIdKey() {
  return ['projects', '/projects/{project_id}/permissions/{permission_id}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['permissions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdPermissionsPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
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
              ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['permissions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .permissions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdJwksKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_id}/jwks', params] as const
}

export function useGetProjectsProjectIdJwks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['jwks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdJwksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).jwks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdJwks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['jwks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdJwksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).jwks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdJwksKey() {
  return ['projects', '/projects/{project_id}/jwks', 'POST'] as const
}

export function usePostProjectsProjectIdJwks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdJwksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['jwks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['jwks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).jwks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdJwksJwksIdKey() {
  return ['projects', '/projects/{project_id}/jwks/{jwks_id}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdJwksJwksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['jwks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdJwksJwksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['jwks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .jwks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdConnectionUriKey(
  params: Parameters<typeof client.projects>[0],
  options: Parameters<ReturnType<typeof client.projects>['connection_uri']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/connection_uri', params, keyArgs] as const
}

export function useGetProjectsProjectIdConnectionUri<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.projects>['connection_uri']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdConnectionUriKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).connection_uri.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdConnectionUri<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.projects>['connection_uri']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdConnectionUriKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['connection_uri']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).connection_uri.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/branches', params, keyArgs] as const
}

export function useGetProjectsProjectIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['branches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).branches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdBranchesKey() {
  return ['projects', '/projects/{project_id}/branches', 'POST'] as const
}

export function usePostProjectsProjectIdBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['branches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['branches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdBranchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['branches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['branches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['branches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['branches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).branches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesCountKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['branches']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/branches/count', params, keyArgs] as const
}

export function useGetProjectsProjectIdBranchesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['branches']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).branches.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['branches']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['branches']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).branches.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
) {
  return ['projects', '/projects/{project_id}/branches/{branch_id}', params, params2] as const
}

export function useGetProjectsProjectIdBranchesBranchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).branches(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).branches(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdBranchesBranchIdKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdBranchesBranchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdBranchesBranchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['delete']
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
              ReturnType<ReturnType<typeof client.projects>['branches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProjectsProjectIdBranchesBranchIdKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}', 'PATCH'] as const
}

export function usePatchProjectsProjectIdBranchesBranchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProjectsProjectIdBranchesBranchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectIdBranchesBranchIdRestoreKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/restore', 'POST'] as const
}

export function usePostProjectsProjectIdBranchesBranchIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdBranchesBranchIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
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
              ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdSchemaKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/schema',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetProjectsProjectIdBranchesBranchIdSchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdSchemaKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchIdSchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdSchemaKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['schema']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdCompareSchemaKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/compare_schema',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetProjectsProjectIdBranchesBranchIdCompareSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdCompareSchemaKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .compare_schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchIdCompareSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdCompareSchemaKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['compare_schema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .compare_schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdBranchesBranchIdSetAsDefaultKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/set_as_default', 'POST'] as const
}

export function usePostProjectsProjectIdBranchesBranchIdSetAsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdBranchesBranchIdSetAsDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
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
              ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['set_as_default']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .set_as_default.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdEndpointsKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/endpoints',
    params,
    params2,
  ] as const
}

export function useGetProjectsProjectIdBranchesBranchIdEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdEndpointsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchIdEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdEndpointsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['endpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdDatabasesKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/databases',
    params,
    params2,
  ] as const
}

export function useGetProjectsProjectIdBranchesBranchIdDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdDatabasesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchIdDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdDatabasesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdBranchesBranchIdDatabasesKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/databases', 'POST'] as const
}

export function usePostProjectsProjectIdBranchesBranchIdDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdBranchesBranchIdDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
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
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .databases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0],
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetProjectsProjectIdBranchesBranchIdDatabasesDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .databases(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchIdDatabasesDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .databases(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameKey() {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
    'DELETE',
  ] as const
}

export function useDeleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['delete']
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
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .databases(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameKey() {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
    'PATCH',
  ] as const
}

export function usePatchProjectsProjectIdBranchesBranchIdDatabasesDatabaseName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['databases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
          >['patch']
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
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['databases']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .databases(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdRolesKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
) {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/roles', params, params2] as const
}

export function useGetProjectsProjectIdBranchesBranchIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdRolesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdRolesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdBranchesBranchIdRolesKey() {
  return ['projects', '/projects/{project_id}/branches/{branch_id}/roles', 'POST'] as const
}

export function usePostProjectsProjectIdBranchesBranchIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdBranchesBranchIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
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
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdRolesRoleNameKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0],
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetProjectsProjectIdBranchesBranchIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdRolesRoleNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdRolesRoleNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdBranchesBranchIdRolesRoleNameKey() {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
    'DELETE',
  ] as const
}

export function useDeleteProjectsProjectIdBranchesBranchIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdBranchesBranchIdRolesRoleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>['delete']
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
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0],
) {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles/{role_name}/reveal_password',
    params,
    params2,
    params3,
  ] as const
}

export function useGetProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reveal_password']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
            >['reveal_password']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
      >['reveal_password']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
            >['reveal_password']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles(params3)
          .reveal_password.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reveal_password']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
            >['reveal_password']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
      >['reveal_password']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
            >['reveal_password']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles(params3)
          .reveal_password.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordKey() {
  return [
    'projects',
    '/projects/{project_id}/branches/{branch_id}/roles/{role_name}/reset_password',
    'POST',
  ] as const
}

export function usePostProjectsProjectIdBranchesBranchIdRolesRoleNameResetPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
        >['reset_password']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['branches']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.projects>['branches']>['roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
            >['reset_password']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
          >['reset_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
          >['reset_password']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
            >['reset_password']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
          >['reset_password']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
          >['reset_password']['post']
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
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
              >['reset_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['branches']>['roles']
              >['reset_password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .branches(params2)
          .roles(params3)
          .reset_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdVpcEndpointsKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_id}/vpc_endpoints', params] as const
}

export function useGetProjectsProjectIdVpcEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['vpc_endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdVpcEndpointsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).vpc_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdVpcEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['vpc_endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdVpcEndpointsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).vpc_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdVpcEndpointsVpcEndpointIdKey() {
  return ['projects', '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}', 'POST'] as const
}

export function usePostProjectsProjectIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['vpc_endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdVpcEndpointsVpcEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']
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
              ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .vpc_endpoints(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdVpcEndpointsVpcEndpointIdKey() {
  return ['projects', '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['vpc_endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdVpcEndpointsVpcEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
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
              ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['vpc_endpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .vpc_endpoints(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdEndpointsKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_id}/endpoints', params] as const
}

export function useGetProjectsProjectIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdEndpointsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdEndpointsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdEndpointsKey() {
  return ['projects', '/projects/{project_id}/endpoints', 'POST'] as const
}

export function usePostProjectsProjectIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[0]
        options?: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['endpoints']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects(params).endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdEndpointsEndpointIdKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['endpoints']>[0],
) {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}', params, params2] as const
}

export function useGetProjectsProjectIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdEndpointsEndpointIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).endpoints(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdEndpointsEndpointIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).endpoints(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdEndpointsEndpointIdKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']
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
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .endpoints(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProjectsProjectIdEndpointsEndpointIdKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}', 'PATCH'] as const
}

export function usePatchProjectsProjectIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProjectsProjectIdEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']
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
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .endpoints(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectIdEndpointsEndpointIdStartKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}/start', 'POST'] as const
}

export function usePostProjectsProjectIdEndpointsEndpointIdStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdEndpointsEndpointIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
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
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .endpoints(params2)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectIdEndpointsEndpointIdSuspendKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}/suspend', 'POST'] as const
}

export function usePostProjectsProjectIdEndpointsEndpointIdSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdEndpointsEndpointIdSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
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
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['suspend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .endpoints(params2)
          .suspend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectsProjectIdEndpointsEndpointIdRestartKey() {
  return ['projects', '/projects/{project_id}/endpoints/{endpoint_id}/restart', 'POST'] as const
}

export function usePostProjectsProjectIdEndpointsEndpointIdRestart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdEndpointsEndpointIdRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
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
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['endpoints']>['restart']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .projects(params)
          .endpoints(params2)
          .restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConsumptionHistoryAccountKey(
  options: Parameters<typeof client.consumption_history.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumption_history', '/consumption_history/account', keyArgs] as const
}

export function useGetConsumptionHistoryAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumption_history.account.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumption_history.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.consumption_history.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumptionHistoryAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumption_history.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumption_history.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumptionHistoryAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumption_history.account.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumption_history.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.consumption_history.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumptionHistoryAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumption_history.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumption_history.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConsumptionHistoryProjectsKey(
  options: Parameters<typeof client.consumption_history.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumption_history', '/consumption_history/projects', keyArgs] as const
}

export function useGetConsumptionHistoryProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumption_history.projects.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumption_history.projects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.consumption_history.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumptionHistoryProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.consumption_history.projects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumption_history.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConsumptionHistoryProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.consumption_history.projects.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.consumption_history.projects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.consumption_history.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConsumptionHistoryProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.consumption_history.projects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.consumption_history.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdKey(params: Parameters<typeof client.organizations>[0]) {
  return ['organizations', '/organizations/{org_id}', params] as const
}

export function useGetOrganizationsOrgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdApiKeysKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{org_id}/api_keys', params] as const
}

export function useGetOrganizationsOrgIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdApiKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdApiKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrgIdApiKeysKey() {
  return ['organizations', '/organizations/{org_id}/api_keys', 'POST'] as const
}

export function usePostOrganizationsOrgIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrgIdApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['api_keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['api_keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .api_keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrgIdApiKeysKeyIdKey() {
  return ['organizations', '/organizations/{org_id}/api_keys/{key_id}', 'DELETE'] as const
}

export function useDeleteOrganizationsOrgIdApiKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['api_keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrgIdApiKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['api_keys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .api_keys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdMembersKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{org_id}/members', params] as const
}

export function useGetOrganizationsOrgIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdMembersMemberIdKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
) {
  return ['organizations', '/organizations/{org_id}/members/{member_id}', params, params2] as const
}

export function useGetOrganizationsOrgIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdMembersMemberIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .members(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdMembersMemberIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .members(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganizationsOrgIdMembersMemberIdKey() {
  return ['organizations', '/organizations/{org_id}/members/{member_id}', 'DELETE'] as const
}

export function useDeleteOrganizationsOrgIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrgIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrgIdMembersMemberIdKey() {
  return ['organizations', '/organizations/{org_id}/members/{member_id}', 'PATCH'] as const
}

export function usePatchOrganizationsOrgIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrgIdMembersMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['members']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['members']>['patch']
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
              ReturnType<ReturnType<typeof client.organizations>['members']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['members']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .members(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdInvitationsKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{org_id}/invitations', params] as const
}

export function useGetOrganizationsOrgIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrgIdInvitationsKey() {
  return ['organizations', '/organizations/{org_id}/invitations', 'POST'] as const
}

export function usePostOrganizationsOrgIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrgIdInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .invitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0],
) {
  return [
    'organizations',
    '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints',
    params,
    params2,
  ] as const
}

export function useGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organizations>['vpc']['region']
            >['vpc_endpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organizations>['vpc']['region']
            >['vpc_endpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .vpc.region(params2)
          .vpc_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organizations>['vpc']['region']
            >['vpc_endpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.organizations>['vpc']['region']
            >['vpc_endpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .vpc.region(params2)
          .vpc_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
  >[0],
) {
  return [
    'organizations',
    '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .vpc.region(params2)
          .vpc_endpoints(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .vpc.region(params2)
          .vpc_endpoints(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdKey() {
  return [
    'organizations',
    '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    'POST',
  ] as const
}

export function usePostOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['post']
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
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .vpc.region(params2)
          .vpc_endpoints(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdKey() {
  return [
    'organizations',
    '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    'DELETE',
  ] as const
}

export function useDeleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['vpc']['region']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['vpc']['region']>['vpc_endpoints']
          >['delete']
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
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organizations>['vpc']['region']
                >['vpc_endpoints']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .vpc.region(params2)
          .vpc_endpoints(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegionsKey() {
  return ['regions', '/regions'] as const
}

export function useGetRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersMeKey() {
  return ['users', '/users/me'] as const
}

export function useGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersMeOrganizationsKey() {
  return ['users', '/users/me/organizations'] as const
}

export function useGetUsersMeOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeOrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.users.me.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeOrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.users.me.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersMeProjectsTransferKey() {
  return ['users', '/users/me/projects/transfer', 'POST'] as const
}

export function usePostUsersMeProjectsTransfer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.projects.transfer.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.projects.transfer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.projects.transfer.post>[0]
      options?: Parameters<typeof client.users.me.projects.transfer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeProjectsTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.projects.transfer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.projects.transfer.post>[0]
        options?: Parameters<typeof client.users.me.projects.transfer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.projects.transfer.post>[0]
            options?: Parameters<typeof client.users.me.projects.transfer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.projects.transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
