import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTagsKey() {
  return ['tags'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getGetWorkspacesWorkspaceIdAlertmanagerDefinitionKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspaceId}/alertmanager/definition', params] as const
}

export function useGetWorkspacesWorkspaceIdAlertmanagerDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdAlertmanagerDefinitionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .alertmanager.definition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceIdAlertmanagerDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdAlertmanagerDefinitionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .alertmanager.definition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWorkspacesWorkspaceIdAlertmanagerDefinitionKey() {
  return ['workspaces', '/workspaces/{workspaceId}/alertmanager/definition', 'PUT'] as const
}

export function usePutWorkspacesWorkspaceIdAlertmanagerDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWorkspacesWorkspaceIdAlertmanagerDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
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
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .alertmanager.definition.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkspacesWorkspaceIdAlertmanagerDefinitionKey() {
  return ['workspaces', '/workspaces/{workspaceId}/alertmanager/definition', 'POST'] as const
}

export function usePostWorkspacesWorkspaceIdAlertmanagerDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesWorkspaceIdAlertmanagerDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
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
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .alertmanager.definition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWorkspacesWorkspaceIdAlertmanagerDefinitionKey() {
  return ['workspaces', '/workspaces/{workspaceId}/alertmanager/definition', 'DELETE'] as const
}

export function useDeleteWorkspacesWorkspaceIdAlertmanagerDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWorkspacesWorkspaceIdAlertmanagerDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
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
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.workspaces>['alertmanager']['definition']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .alertmanager.definition.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceIdLoggingKey(
  params: Parameters<typeof client.workspaces>[0],
) {
  return ['workspaces', '/workspaces/{workspaceId}/logging', params] as const
}

export function useGetWorkspacesWorkspaceIdLogging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['logging']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdLoggingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).logging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceIdLogging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['logging']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdLoggingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).logging.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWorkspacesWorkspaceIdLoggingKey() {
  return ['workspaces', '/workspaces/{workspaceId}/logging', 'PUT'] as const
}

export function usePutWorkspacesWorkspaceIdLogging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWorkspacesWorkspaceIdLoggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['logging']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces(params).logging.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkspacesWorkspaceIdLoggingKey() {
  return ['workspaces', '/workspaces/{workspaceId}/logging', 'POST'] as const
}

export function usePostWorkspacesWorkspaceIdLogging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesWorkspaceIdLoggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['logging']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces(params).logging.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWorkspacesWorkspaceIdLoggingKey() {
  return ['workspaces', '/workspaces/{workspaceId}/logging', 'DELETE'] as const
}

export function useDeleteWorkspacesWorkspaceIdLogging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWorkspacesWorkspaceIdLoggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['logging']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['logging']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .logging.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceIdRulegroupsnamespacesKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspaceId}/rulegroupsnamespaces', params, keyArgs] as const
}

export function useGetWorkspacesWorkspaceIdRulegroupsnamespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdRulegroupsnamespacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .rulegroupsnamespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceIdRulegroupsnamespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdRulegroupsnamespacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .rulegroupsnamespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkspacesWorkspaceIdRulegroupsnamespacesKey() {
  return ['workspaces', '/workspaces/{workspaceId}/rulegroupsnamespaces', 'POST'] as const
}

export function usePostWorkspacesWorkspaceIdRulegroupsnamespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesWorkspaceIdRulegroupsnamespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']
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
              ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.workspaces>['rulegroupsnamespaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .rulegroupsnamespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesKey(options?: Parameters<typeof client.workspaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces', keyArgs] as const
}

export function useGetWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkspacesKey() {
  return ['workspaces', '/workspaces', 'POST'] as const
}

export function usePostWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.workspaces.post>[0]
      options?: Parameters<typeof client.workspaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.workspaces.post>[0]
        options?: Parameters<typeof client.workspaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.workspaces.post>[0]
            options?: Parameters<typeof client.workspaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceIdRulegroupsnamespacesNameKey(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0],
) {
  return [
    'workspaces',
    '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}',
    params,
    params2,
  ] as const
}

export function useGetWorkspacesWorkspaceIdRulegroupsnamespacesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdRulegroupsnamespacesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .rulegroupsnamespaces(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceIdRulegroupsnamespacesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdRulegroupsnamespacesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workspaces(params)
          .rulegroupsnamespaces(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWorkspacesWorkspaceIdRulegroupsnamespacesNameKey() {
  return ['workspaces', '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}', 'PUT'] as const
}

export function usePutWorkspacesWorkspaceIdRulegroupsnamespacesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWorkspacesWorkspaceIdRulegroupsnamespacesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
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
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .rulegroupsnamespaces(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWorkspacesWorkspaceIdRulegroupsnamespacesNameKey() {
  return ['workspaces', '/workspaces/{workspaceId}/rulegroupsnamespaces/{name}', 'DELETE'] as const
}

export function useDeleteWorkspacesWorkspaceIdRulegroupsnamespacesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWorkspacesWorkspaceIdRulegroupsnamespacesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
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
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workspaces>['rulegroupsnamespaces']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workspaces(params)
          .rulegroupsnamespaces(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkspacesWorkspaceIdKey(params: Parameters<typeof client.workspaces>[0]) {
  return ['workspaces', '/workspaces/{workspaceId}', params] as const
}

export function useGetWorkspacesWorkspaceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkspacesWorkspaceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkspacesWorkspaceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWorkspacesWorkspaceIdKey() {
  return ['workspaces', '/workspaces/{workspaceId}', 'DELETE'] as const
}

export function useDeleteWorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWorkspacesWorkspaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkspacesWorkspaceIdAliasKey() {
  return ['workspaces', '/workspaces/{workspaceId}/alias', 'POST'] as const
}

export function usePostWorkspacesWorkspaceIdAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['alias']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['alias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkspacesWorkspaceIdAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workspaces>['alias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[0]
        options?: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workspaces>['alias']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workspaces(params).alias.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
