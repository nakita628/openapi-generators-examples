import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGreengrassKey() {
  return ['greengrass'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGetGreengrassGroupsGroupIdRoleKey(
  params: Parameters<typeof client.greengrass.groups>[0],
) {
  return ['greengrass', '/greengrass/groups/{GroupId}/role', params] as const
}

export function useGetGreengrassGroupsGroupIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdRoleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.groups(params).role.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdRoleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.groups(params).role.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassGroupsGroupIdRoleKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/role', 'PUT'] as const
}

export function usePutGreengrassGroupsGroupIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassGroupsGroupIdRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .groups(params)
          .role.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassGroupsGroupIdRoleKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/role', 'DELETE'] as const
}

export function useDeleteGreengrassGroupsGroupIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassGroupsGroupIdRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['role']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['role']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .groups(params)
          .role.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassServiceroleKey() {
  return ['greengrass', '/greengrass/servicerole'] as const
}

export function useGetGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.servicerole.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassServiceroleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.servicerole.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.servicerole.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassServiceroleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.servicerole.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassServiceroleKey() {
  return ['greengrass', '/greengrass/servicerole', 'PUT'] as const
}

export function usePutGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.servicerole.put>[0]
      options?: Parameters<typeof client.greengrass.servicerole.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassServiceroleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.servicerole.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.servicerole.put>[0]
        options?: Parameters<typeof client.greengrass.servicerole.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.servicerole.put>[0]
            options?: Parameters<typeof client.greengrass.servicerole.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.servicerole.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassServiceroleKey() {
  return ['greengrass', '/greengrass/servicerole', 'DELETE'] as const
}

export function useDeleteGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
      options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassServiceroleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
        options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
            options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.servicerole.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionConnectorsKey(
  options?: Parameters<typeof client.greengrass.definition.connectors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/connectors', keyArgs] as const
}

export function useGetGreengrassDefinitionConnectors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionConnectors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.connectors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionConnectorsKey() {
  return ['greengrass', '/greengrass/definition/connectors', 'POST'] as const
}

export function usePostGreengrassDefinitionConnectors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.connectors.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.connectors.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.definition.connectors.post>[0]
      options?: Parameters<typeof client.greengrass.definition.connectors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.connectors.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.definition.connectors.post>[0]
        options?: Parameters<typeof client.greengrass.definition.connectors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.definition.connectors.post>[0]
            options?: Parameters<typeof client.greengrass.definition.connectors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition.connectors.post(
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

export function getGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsKey(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsKey() {
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
    'POST',
  ] as const
}

export function usePostGreengrassDefinitionConnectorsConnectorDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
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
              ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.connectors>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionCoresKey(
  options?: Parameters<typeof client.greengrass.definition.cores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/cores', keyArgs] as const
}

export function useGetGreengrassDefinitionCores<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.cores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionCoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.cores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionCores<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.cores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionCoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.cores.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.cores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionCoresKey() {
  return ['greengrass', '/greengrass/definition/cores', 'POST'] as const
}

export function usePostGreengrassDefinitionCores<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.cores.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.cores.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.definition.cores.post>[0]
      options?: Parameters<typeof client.greengrass.definition.cores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionCoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.cores.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.definition.cores.post>[0]
        options?: Parameters<typeof client.greengrass.definition.cores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.definition.cores.post>[0]
            options?: Parameters<typeof client.greengrass.definition.cores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition.cores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionCoresCoreDefinitionIdVersionsKey(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/cores/{CoreDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionCoresCoreDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.cores>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionCoresCoreDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .cores(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionCoresCoreDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.cores>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionCoresCoreDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .cores(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionCoresCoreDefinitionIdVersionsKey() {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}/versions', 'POST'] as const
}

export function usePostGreengrassDefinitionCoresCoreDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionCoresCoreDefinitionIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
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
              ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.cores>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .cores(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassGroupsGroupIdDeploymentsKey(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/groups/{GroupId}/deployments', params, keyArgs] as const
}

export function useGetGreengrassGroupsGroupIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassGroupsGroupIdDeploymentsKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/deployments', 'POST'] as const
}

export function usePostGreengrassGroupsGroupIdDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassGroupsGroupIdDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.groups>['deployments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .groups(params)
          .deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionDevicesKey(
  options?: Parameters<typeof client.greengrass.definition.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/devices', keyArgs] as const
}

export function useGetGreengrassDefinitionDevices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionDevices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.devices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionDevicesKey() {
  return ['greengrass', '/greengrass/definition/devices', 'POST'] as const
}

export function usePostGreengrassDefinitionDevices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.devices.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.devices.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.definition.devices.post>[0]
      options?: Parameters<typeof client.greengrass.definition.devices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.devices.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.definition.devices.post>[0]
        options?: Parameters<typeof client.greengrass.definition.devices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.definition.devices.post>[0]
            options?: Parameters<typeof client.greengrass.definition.devices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition.devices.post(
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

export function getGetGreengrassDefinitionDevicesDeviceDefinitionIdVersionsKey(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.devices>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionDevicesDeviceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.devices>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionDevicesDeviceDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionDevicesDeviceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.devices>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionDevicesDeviceDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionDevicesDeviceDefinitionIdVersionsKey() {
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
    'POST',
  ] as const
}

export function usePostGreengrassDefinitionDevicesDeviceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionDevicesDeviceDefinitionIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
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
              ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.devices>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionFunctionsKey(
  options?: Parameters<typeof client.greengrass.definition.functions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/functions', keyArgs] as const
}

export function useGetGreengrassDefinitionFunctions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.functions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionFunctionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionFunctions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.functions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionFunctionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.functions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionFunctionsKey() {
  return ['greengrass', '/greengrass/definition/functions', 'POST'] as const
}

export function usePostGreengrassDefinitionFunctions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.functions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.functions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.definition.functions.post>[0]
      options?: Parameters<typeof client.greengrass.definition.functions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionFunctionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.functions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.definition.functions.post>[0]
        options?: Parameters<typeof client.greengrass.definition.functions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.definition.functions.post>[0]
            options?: Parameters<typeof client.greengrass.definition.functions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition.functions.post(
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

export function getGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsKey(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.functions>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsKey() {
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
    'POST',
  ] as const
}

export function usePostGreengrassDefinitionFunctionsFunctionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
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
              ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.functions>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassGroupsKey(
  options?: Parameters<typeof client.greengrass.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/groups', keyArgs] as const
}

export function useGetGreengrassGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.greengrass.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.greengrass.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassGroupsKey() {
  return ['greengrass', '/greengrass/groups', 'POST'] as const
}

export function usePostGreengrassGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.groups.post>[0]
      options?: Parameters<typeof client.greengrass.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.greengrass.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.groups.post>[0]
        options?: Parameters<typeof client.greengrass.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.groups.post>[0]
            options?: Parameters<typeof client.greengrass.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassGroupsGroupIdCertificateauthoritiesKey(
  params: Parameters<typeof client.greengrass.groups>[0],
) {
  return ['greengrass', '/greengrass/groups/{GroupId}/certificateauthorities', params] as const
}

export function useGetGreengrassGroupsGroupIdCertificateauthorities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdCertificateauthoritiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .certificateauthorities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupIdCertificateauthorities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdCertificateauthoritiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .certificateauthorities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassGroupsGroupIdCertificateauthoritiesKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/certificateauthorities', 'POST'] as const
}

export function usePostGreengrassGroupsGroupIdCertificateauthorities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassGroupsGroupIdCertificateauthoritiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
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
              ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.groups>['certificateauthorities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .groups(params)
          .certificateauthorities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassGroupsGroupIdVersionsKey(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/groups/{GroupId}/versions', params, keyArgs] as const
}

export function useGetGreengrassGroupsGroupIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.groups(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.groups(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassGroupsGroupIdVersionsKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/versions', 'POST'] as const
}

export function usePostGreengrassGroupsGroupIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassGroupsGroupIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .groups(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionLoggersKey(
  options?: Parameters<typeof client.greengrass.definition.loggers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/loggers', keyArgs] as const
}

export function useGetGreengrassDefinitionLoggers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.loggers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionLoggersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.loggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionLoggers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.loggers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionLoggersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.loggers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.loggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionLoggersKey() {
  return ['greengrass', '/greengrass/definition/loggers', 'POST'] as const
}

export function usePostGreengrassDefinitionLoggers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.loggers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.loggers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.definition.loggers.post>[0]
      options?: Parameters<typeof client.greengrass.definition.loggers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionLoggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.loggers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.definition.loggers.post>[0]
        options?: Parameters<typeof client.greengrass.definition.loggers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.definition.loggers.post>[0]
            options?: Parameters<typeof client.greengrass.definition.loggers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition.loggers.post(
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

export function getGetGreengrassDefinitionLoggersLoggerDefinitionIdVersionsKey(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionLoggersLoggerDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionLoggersLoggerDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionLoggersLoggerDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionLoggersLoggerDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionLoggersLoggerDefinitionIdVersionsKey() {
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
    'POST',
  ] as const
}

export function usePostGreengrassDefinitionLoggersLoggerDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionLoggersLoggerDefinitionIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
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
              ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.loggers>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionResourcesKey(
  options?: Parameters<typeof client.greengrass.definition.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/resources', keyArgs] as const
}

export function useGetGreengrassDefinitionResources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionResources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionResourcesKey() {
  return ['greengrass', '/greengrass/definition/resources', 'POST'] as const
}

export function usePostGreengrassDefinitionResources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.resources.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.resources.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.definition.resources.post>[0]
      options?: Parameters<typeof client.greengrass.definition.resources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.resources.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.definition.resources.post>[0]
        options?: Parameters<typeof client.greengrass.definition.resources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.definition.resources.post>[0]
            options?: Parameters<typeof client.greengrass.definition.resources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition.resources.post(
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

export function getGetGreengrassDefinitionResourcesResourceDefinitionIdVersionsKey(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionResourcesResourceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionResourcesResourceDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionResourcesResourceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.resources>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionResourcesResourceDefinitionIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionResourcesResourceDefinitionIdVersionsKey() {
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
    'POST',
  ] as const
}

export function usePostGreengrassDefinitionResourcesResourceDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionResourcesResourceDefinitionIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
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
              ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.resources>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGreengrassUpdatesKey() {
  return ['greengrass', '/greengrass/updates', 'POST'] as const
}

export function usePostGreengrassUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.updates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.updates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.updates.post>[0]
      options?: Parameters<typeof client.greengrass.updates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.greengrass.updates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.updates.post>[0]
        options?: Parameters<typeof client.greengrass.updates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.updates.post>[0]
            options?: Parameters<typeof client.greengrass.updates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.updates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionSubscriptionsKey(
  options?: Parameters<typeof client.greengrass.definition.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/definition/subscriptions', keyArgs] as const
}

export function useGetGreengrassDefinitionSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.definition.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionSubscriptionsKey() {
  return ['greengrass', '/greengrass/definition/subscriptions', 'POST'] as const
}

export function usePostGreengrassDefinitionSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.definition.subscriptions.post>[0]
      options?: Parameters<typeof client.greengrass.definition.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassDefinitionSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.definition.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.definition.subscriptions.post>[0]
        options?: Parameters<typeof client.greengrass.definition.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.definition.subscriptions.post>[0]
            options?: Parameters<typeof client.greengrass.definition.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition.subscriptions.post(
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

export function getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsKey(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsKey(
            params,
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
            ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsKey(
            params,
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
            ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsKey() {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
    'POST',
  ] as const
}

export function usePostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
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
              ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionConnectorsConnectorDefinitionIdKey(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
) {
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}',
    params,
  ] as const
}

export function useGetGreengrassDefinitionConnectorsConnectorDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionConnectorsConnectorDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionConnectorsConnectorDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionConnectorsConnectorDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassDefinitionConnectorsConnectorDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/connectors/{ConnectorDefinitionId}', 'PUT'] as const
}

export function usePutGreengrassDefinitionConnectorsConnectorDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassDefinitionConnectorsConnectorDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.connectors>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassDefinitionConnectorsConnectorDefinitionIdKey() {
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}',
    'DELETE',
  ] as const
}

export function useDeleteGreengrassDefinitionConnectorsConnectorDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.connectors>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassDefinitionConnectorsConnectorDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.connectors>['delete']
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
              ReturnType<typeof client.greengrass.definition.connectors>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.connectors>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionCoresCoreDefinitionIdKey(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
) {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}', params] as const
}

export function useGetGreengrassDefinitionCoresCoreDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionCoresCoreDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.cores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionCoresCoreDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionCoresCoreDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition.cores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassDefinitionCoresCoreDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}', 'PUT'] as const
}

export function usePutGreengrassDefinitionCoresCoreDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassDefinitionCoresCoreDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .cores(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassDefinitionCoresCoreDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/cores/{CoreDefinitionId}', 'DELETE'] as const
}

export function useDeleteGreengrassDefinitionCoresCoreDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassDefinitionCoresCoreDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.cores>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.definition.cores>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .cores(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionDevicesDeviceDefinitionIdKey(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
) {
  return ['greengrass', '/greengrass/definition/devices/{DeviceDefinitionId}', params] as const
}

export function useGetGreengrassDefinitionDevicesDeviceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionDevicesDeviceDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionDevicesDeviceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionDevicesDeviceDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassDefinitionDevicesDeviceDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/devices/{DeviceDefinitionId}', 'PUT'] as const
}

export function usePutGreengrassDefinitionDevicesDeviceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassDefinitionDevicesDeviceDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassDefinitionDevicesDeviceDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/devices/{DeviceDefinitionId}', 'DELETE'] as const
}

export function useDeleteGreengrassDefinitionDevicesDeviceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassDefinitionDevicesDeviceDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.greengrass.definition.devices>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.devices>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionFunctionsFunctionDefinitionIdKey(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
) {
  return ['greengrass', '/greengrass/definition/functions/{FunctionDefinitionId}', params] as const
}

export function useGetGreengrassDefinitionFunctionsFunctionDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionFunctionsFunctionDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionFunctionsFunctionDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionFunctionsFunctionDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassDefinitionFunctionsFunctionDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/functions/{FunctionDefinitionId}', 'PUT'] as const
}

export function usePutGreengrassDefinitionFunctionsFunctionDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.functions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassDefinitionFunctionsFunctionDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.functions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.definition.functions>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.functions>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassDefinitionFunctionsFunctionDefinitionIdKey() {
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}',
    'DELETE',
  ] as const
}

export function useDeleteGreengrassDefinitionFunctionsFunctionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassDefinitionFunctionsFunctionDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.functions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.functions>['delete']>[1]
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
              ReturnType<typeof client.greengrass.definition.functions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.functions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassGroupsGroupIdKey(
  params: Parameters<typeof client.greengrass.groups>[0],
) {
  return ['greengrass', '/greengrass/groups/{GroupId}', params] as const
}

export function useGetGreengrassGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassGroupsGroupIdKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}', 'PUT'] as const
}

export function usePutGreengrassGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassGroupsGroupIdKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}', 'DELETE'] as const
}

export function useDeleteGreengrassGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionLoggersLoggerDefinitionIdKey(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
) {
  return ['greengrass', '/greengrass/definition/loggers/{LoggerDefinitionId}', params] as const
}

export function useGetGreengrassDefinitionLoggersLoggerDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionLoggersLoggerDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionLoggersLoggerDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionLoggersLoggerDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassDefinitionLoggersLoggerDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/loggers/{LoggerDefinitionId}', 'PUT'] as const
}

export function usePutGreengrassDefinitionLoggersLoggerDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassDefinitionLoggersLoggerDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassDefinitionLoggersLoggerDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/loggers/{LoggerDefinitionId}', 'DELETE'] as const
}

export function useDeleteGreengrassDefinitionLoggersLoggerDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassDefinitionLoggersLoggerDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.loggers>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionResourcesResourceDefinitionIdKey(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
) {
  return ['greengrass', '/greengrass/definition/resources/{ResourceDefinitionId}', params] as const
}

export function useGetGreengrassDefinitionResourcesResourceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionResourcesResourceDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionResourcesResourceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionResourcesResourceDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassDefinitionResourcesResourceDefinitionIdKey() {
  return ['greengrass', '/greengrass/definition/resources/{ResourceDefinitionId}', 'PUT'] as const
}

export function usePutGreengrassDefinitionResourcesResourceDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.resources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassDefinitionResourcesResourceDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.resources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.definition.resources>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.resources>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassDefinitionResourcesResourceDefinitionIdKey() {
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}',
    'DELETE',
  ] as const
}

export function useDeleteGreengrassDefinitionResourcesResourceDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassDefinitionResourcesResourceDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.resources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.definition.resources>['delete']>[1]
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
              ReturnType<typeof client.greengrass.definition.resources>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.resources>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdKey(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
) {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    params,
  ] as const
}

export function useGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdKey() {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    'PUT',
  ] as const
}

export function usePutGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['put']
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
              ReturnType<typeof client.greengrass.definition.subscriptions>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdKey() {
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    'DELETE',
  ] as const
}

export function useDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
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
              ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.definition.subscriptions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassBulkDeploymentsBulkDeploymentIdStatusKey(
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
) {
  return ['greengrass', '/greengrass/bulk/deployments/{BulkDeploymentId}/status', params] as const
}

export function useGetGreengrassBulkDeploymentsBulkDeploymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassBulkDeploymentsBulkDeploymentIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.bulk
          .deployments(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassBulkDeploymentsBulkDeploymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassBulkDeploymentsBulkDeploymentIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.bulk
          .deployments(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassThingsThingNameConnectivityInfoKey(
  params: Parameters<typeof client.greengrass.things>[0],
) {
  return ['greengrass', '/greengrass/things/{ThingName}/connectivityInfo', params] as const
}

export function useGetGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassThingsThingNameConnectivityInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .things(params)
          .connectivityInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassThingsThingNameConnectivityInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .things(params)
          .connectivityInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassThingsThingNameConnectivityInfoKey() {
  return ['greengrass', '/greengrass/things/{ThingName}/connectivityInfo', 'PUT'] as const
}

export function usePutGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassThingsThingNameConnectivityInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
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
              ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .things(params)
          .connectivityInfo.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdKey(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions/{ConnectorDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.greengrass.definition.connectors>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdKey(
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
              ReturnType<typeof client.greengrass.definition.connectors>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.connectors>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.connectors>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.greengrass.definition.connectors>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.connectors>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdKey(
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
              ReturnType<typeof client.greengrass.definition.connectors>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .connectors(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdKey(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0],
) {
  return [
    'greengrass',
    '/greengrass/definition/cores/{CoreDefinitionId}/versions/{CoreDefinitionVersionId}',
    params,
    params2,
  ] as const
}

export function useGetGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .cores(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.cores>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.cores>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.cores>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .cores(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusKey(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0],
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/deployments/{DeploymentId}/status',
    params,
    params2,
  ] as const
}

export function useGetGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .deployments(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['deployments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .deployments(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdKey(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/devices/{DeviceDefinitionId}/versions/{DeviceDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdKey(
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
            ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.devices>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.devices>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdKey(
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
            ReturnType<ReturnType<typeof client.greengrass.definition.devices>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .devices(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdKey(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/functions/{FunctionDefinitionId}/versions/{FunctionDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdKey(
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
            ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.functions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.functions>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdKey(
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
            ReturnType<ReturnType<typeof client.greengrass.definition.functions>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .functions(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdKey(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0],
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities/{CertificateAuthorityId}',
    params,
    params2,
  ] as const
}

export function useGetGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .certificateauthorities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.groups>['certificateauthorities']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .certificateauthorities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryKey(
  params: Parameters<typeof client.greengrass.groups>[0],
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
    params,
  ] as const
}

export function useGetGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.greengrass.groups
            >['certificateauthorities']['configuration']['expiry']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.greengrass.groups
      >['certificateauthorities']['configuration']['expiry']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.greengrass.groups
            >['certificateauthorities']['configuration']['expiry']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .certificateauthorities.configuration.expiry.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.greengrass.groups
            >['certificateauthorities']['configuration']['expiry']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.greengrass.groups
      >['certificateauthorities']['configuration']['expiry']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.greengrass.groups
            >['certificateauthorities']['configuration']['expiry']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .certificateauthorities.configuration.expiry.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryKey() {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
    'PUT',
  ] as const
}

export function usePutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.greengrass.groups
        >['certificateauthorities']['configuration']['expiry']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.greengrass.groups
            >['certificateauthorities']['configuration']['expiry']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.greengrass.groups
          >['certificateauthorities']['configuration']['expiry']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.greengrass.groups
          >['certificateauthorities']['configuration']['expiry']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.greengrass.groups
            >['certificateauthorities']['configuration']['expiry']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.greengrass.groups
          >['certificateauthorities']['configuration']['expiry']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.greengrass.groups
          >['certificateauthorities']['configuration']['expiry']['put']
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
                typeof client.greengrass.groups
              >['certificateauthorities']['configuration']['expiry']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.greengrass.groups
              >['certificateauthorities']['configuration']['expiry']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .groups(params)
          .certificateauthorities.configuration.expiry.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassGroupsGroupIdVersionsGroupVersionIdKey(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0],
) {
  return [
    'greengrass',
    '/greengrass/groups/{GroupId}/versions/{GroupVersionId}',
    params,
    params2,
  ] as const
}

export function useGetGreengrassGroupsGroupIdVersionsGroupVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdVersionsGroupVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassGroupsGroupIdVersionsGroupVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.groups>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassGroupsGroupIdVersionsGroupVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.greengrass.groups>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .groups(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdKey(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/loggers/{LoggerDefinitionId}/versions/{LoggerDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdKey(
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
            ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.loggers>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.loggers>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdKey(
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
            ReturnType<ReturnType<typeof client.greengrass.definition.loggers>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .loggers(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdKey(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0],
) {
  return [
    'greengrass',
    '/greengrass/definition/resources/{ResourceDefinitionId}/versions/{ResourceDefinitionVersionId}',
    params,
    params2,
  ] as const
}

export function useGetGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.resources>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.resources>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.definition.resources>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .resources(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdKey(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions/{SubscriptionDefinitionVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.greengrass.definition.subscriptions>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdKey(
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
              ReturnType<typeof client.greengrass.definition.subscriptions>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.definition.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.greengrass.definition.subscriptions>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.definition.subscriptions>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdKey(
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
              ReturnType<typeof client.greengrass.definition.subscriptions>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.definition
          .subscriptions(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassThingsThingNameRuntimeconfigKey(
  params: Parameters<typeof client.greengrass.things>[0],
) {
  return ['greengrass', '/greengrass/things/{ThingName}/runtimeconfig', params] as const
}

export function useGetGreengrassThingsThingNameRuntimeconfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassThingsThingNameRuntimeconfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .things(params)
          .runtimeconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassThingsThingNameRuntimeconfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassThingsThingNameRuntimeconfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .things(params)
          .runtimeconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassThingsThingNameRuntimeconfigKey() {
  return ['greengrass', '/greengrass/things/{ThingName}/runtimeconfig', 'PUT'] as const
}

export function usePutGreengrassThingsThingNameRuntimeconfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassThingsThingNameRuntimeconfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.things>['runtimeconfig']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .things(params)
          .runtimeconfig.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsKey(
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/bulk/deployments/{BulkDeploymentId}/detailed-reports',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.bulk
          .deployments(params)
          ['detailed-reports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.bulk.deployments>['detailed-reports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.bulk
          .deployments(params)
          ['detailed-reports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassBulkDeploymentsKey(
  options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/bulk/deployments', keyArgs] as const
}

export function useGetGreengrassBulkDeployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassBulkDeploymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.bulk.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassBulkDeployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.bulk.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassBulkDeploymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.bulk.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.bulk.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassBulkDeploymentsKey() {
  return ['greengrass', '/greengrass/bulk/deployments', 'POST'] as const
}

export function usePostGreengrassBulkDeployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.bulk.deployments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.bulk.deployments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.bulk.deployments.post>[0]
      options?: Parameters<typeof client.greengrass.bulk.deployments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassBulkDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.bulk.deployments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.bulk.deployments.post>[0]
        options?: Parameters<typeof client.greengrass.bulk.deployments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.bulk.deployments.post>[0]
            options?: Parameters<typeof client.greengrass.bulk.deployments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.bulk.deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resource-arn}', params] as const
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
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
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

export function getPostGreengrassGroupsGroupIdDeploymentsResetKey() {
  return ['greengrass', '/greengrass/groups/{GroupId}/deployments/$reset', 'POST'] as const
}

export function usePostGreengrassGroupsGroupIdDeploymentsReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassGroupsGroupIdDeploymentsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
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
              ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.groups>['deployments']['$reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .groups(params)
          .deployments.$reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutGreengrassBulkDeploymentsBulkDeploymentIdStopKey() {
  return ['greengrass', '/greengrass/bulk/deployments/{BulkDeploymentId}/$stop', 'PUT'] as const
}

export function usePutGreengrassBulkDeploymentsBulkDeploymentIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.bulk.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassBulkDeploymentsBulkDeploymentIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']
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
              ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.bulk.deployments>['$stop']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.bulk
          .deployments(params)
          .$stop.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
