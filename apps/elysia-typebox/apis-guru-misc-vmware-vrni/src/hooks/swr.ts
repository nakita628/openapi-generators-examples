import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getDataSourcesKey() {
  return ['data-sources'] as const
}

export function getEntitiesKey() {
  return ['entities'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getInfraKey() {
  return ['infra'] as const
}

export function getMicroSegKey() {
  return ['micro-seg'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getPostAuthTokenKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function usePostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.token.post>[0]
        options?: Parameters<typeof client.auth.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.token.post>[0]
            options?: Parameters<typeof client.auth.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthTokenKey() {
  return ['auth', '/auth/token', 'DELETE'] as const
}

export function useDeleteAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.token.delete>[0]
      options?: Parameters<typeof client.auth.token.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.token.delete>[0]
        options?: Parameters<typeof client.auth.token.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.token.delete>[0]
            options?: Parameters<typeof client.auth.token.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.token.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesAristaSwitchesKey() {
  return ['data-sources', '/data-sources/arista-switches'] as const
}

export function useGetDataSourcesAristaSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['arista-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesAristaSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['arista-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesAristaSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['arista-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesAristaSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['arista-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesAristaSwitchesKey() {
  return ['data-sources', '/data-sources/arista-switches', 'POST'] as const
}

export function usePostDataSourcesAristaSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesAristaSwitchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['arista-switches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['arista-switches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['arista-switches'].post(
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

export function getGetDataSourcesAristaSwitchesIdKey(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
) {
  return ['data-sources', '/data-sources/arista-switches/{id}', params] as const
}

export function useGetDataSourcesAristaSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesAristaSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesAristaSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesAristaSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesAristaSwitchesIdKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}', 'PUT'] as const
}

export function usePutDataSourcesAristaSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesAristaSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['arista-switches']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['put']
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
              ReturnType<(typeof client)['data-sources']['arista-switches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesAristaSwitchesIdKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesAristaSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesAristaSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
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
              ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesAristaSwitchesIdDisableKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesAristaSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesAristaSwitchesIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesAristaSwitchesIdEnableKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesAristaSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesAristaSwitchesIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesAristaSwitchesIdSnmpConfigKey(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
) {
  return ['data-sources', '/data-sources/arista-switches/{id}/snmp-config', params] as const
}

export function useGetDataSourcesAristaSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesAristaSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesAristaSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesAristaSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesAristaSwitchesIdSnmpConfigKey() {
  return ['data-sources', '/data-sources/arista-switches/{id}/snmp-config', 'PUT'] as const
}

export function usePutDataSourcesAristaSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['arista-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesAristaSwitchesIdSnmpConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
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
              ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['arista-switches']>['snmp-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['arista-switches'](params)
          ['snmp-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesBrocadeSwitchesKey() {
  return ['data-sources', '/data-sources/brocade-switches'] as const
}

export function useGetDataSourcesBrocadeSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['brocade-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesBrocadeSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['brocade-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesBrocadeSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['brocade-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesBrocadeSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['brocade-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesBrocadeSwitchesKey() {
  return ['data-sources', '/data-sources/brocade-switches', 'POST'] as const
}

export function usePostDataSourcesBrocadeSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesBrocadeSwitchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['brocade-switches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['brocade-switches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['brocade-switches'].post(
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

export function getGetDataSourcesBrocadeSwitchesIdKey(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
) {
  return ['data-sources', '/data-sources/brocade-switches/{id}', params] as const
}

export function useGetDataSourcesBrocadeSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesBrocadeSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesBrocadeSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesBrocadeSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesBrocadeSwitchesIdKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}', 'PUT'] as const
}

export function usePutDataSourcesBrocadeSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesBrocadeSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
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
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesBrocadeSwitchesIdKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesBrocadeSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesBrocadeSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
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
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesBrocadeSwitchesIdDisableKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesBrocadeSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesBrocadeSwitchesIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesBrocadeSwitchesIdEnableKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesBrocadeSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesBrocadeSwitchesIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesBrocadeSwitchesIdSnmpConfigKey(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
) {
  return ['data-sources', '/data-sources/brocade-switches/{id}/snmp-config', params] as const
}

export function useGetDataSourcesBrocadeSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesBrocadeSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesBrocadeSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesBrocadeSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesBrocadeSwitchesIdSnmpConfigKey() {
  return ['data-sources', '/data-sources/brocade-switches/{id}/snmp-config', 'PUT'] as const
}

export function usePutDataSourcesBrocadeSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['brocade-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesBrocadeSwitchesIdSnmpConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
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
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['brocade-switches']>['snmp-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['brocade-switches'](params)
          ['snmp-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesCheckpointFirewallsKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls'] as const
}

export function useGetDataSourcesCheckpointFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCheckpointFirewallsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['data-sources']['checkpoint-firewalls'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesCheckpointFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCheckpointFirewallsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['data-sources']['checkpoint-firewalls'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesCheckpointFirewallsKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls', 'POST'] as const
}

export function usePostDataSourcesCheckpointFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesCheckpointFirewallsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['checkpoint-firewalls'].post(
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

export function getGetDataSourcesCheckpointFirewallsIdKey(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
) {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', params] as const
}

export function useGetDataSourcesCheckpointFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCheckpointFirewallsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['checkpoint-firewalls'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesCheckpointFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCheckpointFirewallsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['checkpoint-firewalls'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesCheckpointFirewallsIdKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', 'PUT'] as const
}

export function usePutDataSourcesCheckpointFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesCheckpointFirewallsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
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
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['checkpoint-firewalls'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesCheckpointFirewallsIdKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesCheckpointFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesCheckpointFirewallsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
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
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['checkpoint-firewalls'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesCheckpointFirewallsIdDisableKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesCheckpointFirewallsIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesCheckpointFirewallsIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['checkpoint-firewalls'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesCheckpointFirewallsIdEnableKey() {
  return ['data-sources', '/data-sources/checkpoint-firewalls/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesCheckpointFirewallsIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['checkpoint-firewalls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesCheckpointFirewallsIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['checkpoint-firewalls']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['checkpoint-firewalls'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesCiscoSwitchesKey() {
  return ['data-sources', '/data-sources/cisco-switches'] as const
}

export function useGetDataSourcesCiscoSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['cisco-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCiscoSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['cisco-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesCiscoSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['cisco-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCiscoSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['cisco-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesCiscoSwitchesKey() {
  return ['data-sources', '/data-sources/cisco-switches', 'POST'] as const
}

export function usePostDataSourcesCiscoSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesCiscoSwitchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['cisco-switches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['cisco-switches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['cisco-switches'].post(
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

export function getGetDataSourcesCiscoSwitchesIdKey(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
) {
  return ['data-sources', '/data-sources/cisco-switches/{id}', params] as const
}

export function useGetDataSourcesCiscoSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCiscoSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesCiscoSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCiscoSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesCiscoSwitchesIdKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}', 'PUT'] as const
}

export function usePutDataSourcesCiscoSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesCiscoSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']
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
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesCiscoSwitchesIdKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesCiscoSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesCiscoSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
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
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesCiscoSwitchesIdDisableKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesCiscoSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesCiscoSwitchesIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesCiscoSwitchesIdEnableKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesCiscoSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesCiscoSwitchesIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesCiscoSwitchesIdSnmpConfigKey(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
) {
  return ['data-sources', '/data-sources/cisco-switches/{id}/snmp-config', params] as const
}

export function useGetDataSourcesCiscoSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCiscoSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesCiscoSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesCiscoSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesCiscoSwitchesIdSnmpConfigKey() {
  return ['data-sources', '/data-sources/cisco-switches/{id}/snmp-config', 'PUT'] as const
}

export function usePutDataSourcesCiscoSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['cisco-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesCiscoSwitchesIdSnmpConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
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
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['cisco-switches']>['snmp-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['cisco-switches'](params)
          ['snmp-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesDellSwitchesKey() {
  return ['data-sources', '/data-sources/dell-switches'] as const
}

export function useGetDataSourcesDellSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['dell-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesDellSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['dell-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesDellSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['dell-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesDellSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['dell-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesDellSwitchesKey() {
  return ['data-sources', '/data-sources/dell-switches', 'POST'] as const
}

export function usePostDataSourcesDellSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesDellSwitchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['dell-switches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['dell-switches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['dell-switches'].post(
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

export function getGetDataSourcesDellSwitchesIdKey(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
) {
  return ['data-sources', '/data-sources/dell-switches/{id}', params] as const
}

export function useGetDataSourcesDellSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesDellSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesDellSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesDellSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesDellSwitchesIdKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}', 'PUT'] as const
}

export function usePutDataSourcesDellSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesDellSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesDellSwitchesIdKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesDellSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesDellSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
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
              ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesDellSwitchesIdDisableKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesDellSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesDellSwitchesIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesDellSwitchesIdEnableKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesDellSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesDellSwitchesIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesDellSwitchesIdSnmpConfigKey(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
) {
  return ['data-sources', '/data-sources/dell-switches/{id}/snmp-config', params] as const
}

export function useGetDataSourcesDellSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesDellSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesDellSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesDellSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesDellSwitchesIdSnmpConfigKey() {
  return ['data-sources', '/data-sources/dell-switches/{id}/snmp-config', 'PUT'] as const
}

export function usePutDataSourcesDellSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['dell-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesDellSwitchesIdSnmpConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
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
              ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['dell-switches']>['snmp-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['dell-switches'](params)
          ['snmp-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesHpovManagersKey() {
  return ['data-sources', '/data-sources/hpov-managers'] as const
}

export function useGetDataSourcesHpovManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['hpov-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesHpovManagersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['hpov-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesHpovManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['hpov-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesHpovManagersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['hpov-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesHpovManagersKey() {
  return ['data-sources', '/data-sources/hpov-managers', 'POST'] as const
}

export function usePostDataSourcesHpovManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesHpovManagersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['hpov-managers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['hpov-managers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['hpov-managers'].post(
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

export function getGetDataSourcesHpovManagersIdKey(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
) {
  return ['data-sources', '/data-sources/hpov-managers/{id}', params] as const
}

export function useGetDataSourcesHpovManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesHpovManagersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['hpov-managers'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesHpovManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesHpovManagersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['hpov-managers'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesHpovManagersIdKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}', 'PUT'] as const
}

export function usePutDataSourcesHpovManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesHpovManagersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['hpov-managers'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesHpovManagersIdKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesHpovManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesHpovManagersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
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
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['hpov-managers'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesHpovManagersIdDisableKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesHpovManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesHpovManagersIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['hpov-managers'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesHpovManagersIdEnableKey() {
  return ['data-sources', '/data-sources/hpov-managers/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesHpovManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpov-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesHpovManagersIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpov-managers']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['hpov-managers'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesHpvcManagersKey() {
  return ['data-sources', '/data-sources/hpvc-managers'] as const
}

export function useGetDataSourcesHpvcManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesHpvcManagersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['hpvc-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesHpvcManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesHpvcManagersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['hpvc-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesHpvcManagersKey() {
  return ['data-sources', '/data-sources/hpvc-managers', 'POST'] as const
}

export function usePostDataSourcesHpvcManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesHpvcManagersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['hpvc-managers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['hpvc-managers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['hpvc-managers'].post(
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

export function getGetDataSourcesHpvcManagersIdKey(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
) {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', params] as const
}

export function useGetDataSourcesHpvcManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesHpvcManagersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['hpvc-managers'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesHpvcManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesHpvcManagersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['hpvc-managers'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesHpvcManagersIdKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', 'PUT'] as const
}

export function usePutDataSourcesHpvcManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesHpvcManagersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['hpvc-managers'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesHpvcManagersIdKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesHpvcManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesHpvcManagersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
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
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['hpvc-managers'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesHpvcManagersIdDisableKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesHpvcManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesHpvcManagersIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['hpvc-managers'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesHpvcManagersIdEnableKey() {
  return ['data-sources', '/data-sources/hpvc-managers/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesHpvcManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['hpvc-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesHpvcManagersIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['hpvc-managers']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['hpvc-managers'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesJuniperSwitchesKey() {
  return ['data-sources', '/data-sources/juniper-switches'] as const
}

export function useGetDataSourcesJuniperSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['juniper-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesJuniperSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['juniper-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesJuniperSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['juniper-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesJuniperSwitchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['juniper-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesJuniperSwitchesKey() {
  return ['data-sources', '/data-sources/juniper-switches', 'POST'] as const
}

export function usePostDataSourcesJuniperSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesJuniperSwitchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['juniper-switches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['juniper-switches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['juniper-switches'].post(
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

export function getGetDataSourcesJuniperSwitchesIdKey(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
) {
  return ['data-sources', '/data-sources/juniper-switches/{id}', params] as const
}

export function useGetDataSourcesJuniperSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesJuniperSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesJuniperSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesJuniperSwitchesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesJuniperSwitchesIdKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}', 'PUT'] as const
}

export function usePutDataSourcesJuniperSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesJuniperSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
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
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesJuniperSwitchesIdKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesJuniperSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesJuniperSwitchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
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
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesJuniperSwitchesIdDisableKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesJuniperSwitchesIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesJuniperSwitchesIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesJuniperSwitchesIdEnableKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesJuniperSwitchesIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesJuniperSwitchesIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesJuniperSwitchesIdSnmpConfigKey(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
) {
  return ['data-sources', '/data-sources/juniper-switches/{id}/snmp-config', params] as const
}

export function useGetDataSourcesJuniperSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesJuniperSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesJuniperSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesJuniperSwitchesIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesJuniperSwitchesIdSnmpConfigKey() {
  return ['data-sources', '/data-sources/juniper-switches/{id}/snmp-config', 'PUT'] as const
}

export function usePutDataSourcesJuniperSwitchesIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['juniper-switches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesJuniperSwitchesIdSnmpConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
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
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['juniper-switches']>['snmp-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['juniper-switches'](params)
          ['snmp-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesNsxvManagersKey() {
  return ['data-sources', '/data-sources/nsxv-managers'] as const
}

export function useGetDataSourcesNsxvManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesNsxvManagersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['nsxv-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesNsxvManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesNsxvManagersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['nsxv-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesNsxvManagersKey() {
  return ['data-sources', '/data-sources/nsxv-managers', 'POST'] as const
}

export function usePostDataSourcesNsxvManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesNsxvManagersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['nsxv-managers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['nsxv-managers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['nsxv-managers'].post(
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

export function getGetDataSourcesNsxvManagersIdKey(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
) {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', params] as const
}

export function useGetDataSourcesNsxvManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesNsxvManagersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesNsxvManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesNsxvManagersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesNsxvManagersIdKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', 'PUT'] as const
}

export function usePutDataSourcesNsxvManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesNsxvManagersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesNsxvManagersIdKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesNsxvManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesNsxvManagersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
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
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesNsxvManagersIdControllerClusterKey(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
) {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/controller-cluster', params] as const
}

export function useGetDataSourcesNsxvManagersIdControllerCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['data-sources']['nsxv-managers']
            >['controller-cluster']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesNsxvManagersIdControllerClusterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['data-sources']['nsxv-managers']
            >['controller-cluster']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          ['controller-cluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesNsxvManagersIdControllerCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['data-sources']['nsxv-managers']
            >['controller-cluster']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesNsxvManagersIdControllerClusterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['data-sources']['nsxv-managers']
            >['controller-cluster']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          ['controller-cluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesNsxvManagersIdControllerClusterKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/controller-cluster', 'PUT'] as const
}

export function usePutDataSourcesNsxvManagersIdControllerCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['data-sources']['nsxv-managers']
            >['controller-cluster']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesNsxvManagersIdControllerClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['data-sources']['nsxv-managers']
            >['controller-cluster']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['controller-cluster']['put']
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
                (typeof client)['data-sources']['nsxv-managers']
              >['controller-cluster']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['data-sources']['nsxv-managers']
              >['controller-cluster']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          ['controller-cluster'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesNsxvManagersIdDisableKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesNsxvManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesNsxvManagersIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesNsxvManagersIdEnableKey() {
  return ['data-sources', '/data-sources/nsxv-managers/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesNsxvManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['nsxv-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesNsxvManagersIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['nsxv-managers']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['nsxv-managers'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesPanoramaFirewallsKey() {
  return ['data-sources', '/data-sources/panorama-firewalls'] as const
}

export function useGetDataSourcesPanoramaFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesPanoramaFirewallsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['data-sources']['panorama-firewalls'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesPanoramaFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesPanoramaFirewallsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['data-sources']['panorama-firewalls'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesPanoramaFirewallsKey() {
  return ['data-sources', '/data-sources/panorama-firewalls', 'POST'] as const
}

export function usePostDataSourcesPanoramaFirewalls<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesPanoramaFirewallsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['panorama-firewalls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['panorama-firewalls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['panorama-firewalls'].post(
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

export function getGetDataSourcesPanoramaFirewallsIdKey(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
) {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', params] as const
}

export function useGetDataSourcesPanoramaFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesPanoramaFirewallsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['panorama-firewalls'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesPanoramaFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesPanoramaFirewallsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['panorama-firewalls'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesPanoramaFirewallsIdKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', 'PUT'] as const
}

export function usePutDataSourcesPanoramaFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesPanoramaFirewallsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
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
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['panorama-firewalls'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesPanoramaFirewallsIdKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesPanoramaFirewallsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesPanoramaFirewallsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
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
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['panorama-firewalls'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesPanoramaFirewallsIdDisableKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesPanoramaFirewallsIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesPanoramaFirewallsIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['panorama-firewalls'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesPanoramaFirewallsIdEnableKey() {
  return ['data-sources', '/data-sources/panorama-firewalls/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesPanoramaFirewallsIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['panorama-firewalls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesPanoramaFirewallsIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['panorama-firewalls']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['panorama-firewalls'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesUcsManagersKey() {
  return ['data-sources', '/data-sources/ucs-managers'] as const
}

export function useGetDataSourcesUcsManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['ucs-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesUcsManagersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['ucs-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesUcsManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['ucs-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesUcsManagersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']['ucs-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesUcsManagersKey() {
  return ['data-sources', '/data-sources/ucs-managers', 'POST'] as const
}

export function usePostDataSourcesUcsManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesUcsManagersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['ucs-managers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['ucs-managers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']['ucs-managers'].post(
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

export function getGetDataSourcesUcsManagersIdKey(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
) {
  return ['data-sources', '/data-sources/ucs-managers/{id}', params] as const
}

export function useGetDataSourcesUcsManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesUcsManagersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesUcsManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesUcsManagersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesUcsManagersIdKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}', 'PUT'] as const
}

export function usePutDataSourcesUcsManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesUcsManagersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesUcsManagersIdKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesUcsManagersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesUcsManagersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']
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
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesUcsManagersIdDisableKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesUcsManagersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesUcsManagersIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesUcsManagersIdEnableKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesUcsManagersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesUcsManagersIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesUcsManagersIdSnmpConfigKey(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
) {
  return ['data-sources', '/data-sources/ucs-managers/{id}/snmp-config', params] as const
}

export function useGetDataSourcesUcsManagersIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesUcsManagersIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesUcsManagersIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesUcsManagersIdSnmpConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          ['snmp-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesUcsManagersIdSnmpConfigKey() {
  return ['data-sources', '/data-sources/ucs-managers/{id}/snmp-config', 'PUT'] as const
}

export function usePutDataSourcesUcsManagersIdSnmpConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['ucs-managers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesUcsManagersIdSnmpConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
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
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['ucs-managers']>['snmp-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          ['ucs-managers'](params)
          ['snmp-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesVcentersKey() {
  return ['data-sources', '/data-sources/vcenters'] as const
}

export function useGetDataSourcesVcenters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['vcenters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesVcentersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources'].vcenters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesVcenters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['data-sources']['vcenters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesVcentersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources'].vcenters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDataSourcesVcentersKey() {
  return ['data-sources', '/data-sources/vcenters', 'POST'] as const
}

export function usePostDataSourcesVcenters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['data-sources']['vcenters']['post']>[0]
      options?: Parameters<(typeof client)['data-sources']['vcenters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesVcentersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['data-sources']['vcenters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['data-sources']['vcenters']['post']>[0]
        options?: Parameters<(typeof client)['data-sources']['vcenters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['data-sources']['vcenters']['post']>[0]
            options?: Parameters<(typeof client)['data-sources']['vcenters']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources'].vcenters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataSourcesVcentersIdKey(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
) {
  return ['data-sources', '/data-sources/vcenters/{id}', params] as const
}

export function useGetDataSourcesVcentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesVcentersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources'].vcenters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourcesVcentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourcesVcentersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['data-sources'].vcenters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataSourcesVcentersIdKey() {
  return ['data-sources', '/data-sources/vcenters/{id}', 'PUT'] as const
}

export function usePutDataSourcesVcentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataSourcesVcentersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          .vcenters(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDataSourcesVcentersIdKey() {
  return ['data-sources', '/data-sources/vcenters/{id}', 'DELETE'] as const
}

export function useDeleteDataSourcesVcentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDataSourcesVcentersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['data-sources']['vcenters']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['vcenters']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          .vcenters(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesVcentersIdDisableKey() {
  return ['data-sources', '/data-sources/vcenters/{id}/disable', 'POST'] as const
}

export function usePostDataSourcesVcentersIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesVcentersIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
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
              ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['vcenters']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          .vcenters(params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataSourcesVcentersIdEnableKey() {
  return ['data-sources', '/data-sources/vcenters/{id}/enable', 'POST'] as const
}

export function usePostDataSourcesVcentersIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['data-sources']['vcenters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataSourcesVcentersIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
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
              ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['data-sources']['vcenters']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['data-sources']
          .vcenters(params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEntitiesClustersKey(
  options?: Parameters<typeof client.entities.clusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/clusters', keyArgs] as const
}

export function useGetEntitiesClusters<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesClusters<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesClustersIdKey(
  params: Parameters<typeof client.entities.clusters>[0],
  options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/clusters/{id}', params, keyArgs] as const
}

export function useGetEntitiesClustersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesClustersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesClustersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesClustersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesDatastoresKey(
  options?: Parameters<typeof client.entities.datastores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/datastores', keyArgs] as const
}

export function useGetEntitiesDatastores<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.datastores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.datastores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.datastores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDatastoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.datastores.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.datastores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesDatastores<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.datastores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.datastores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.datastores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDatastoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.datastores.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.datastores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesDatastoresIdKey(
  params: Parameters<typeof client.entities.datastores>[0],
  options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/datastores/{id}', params, keyArgs] as const
}

export function useGetEntitiesDatastoresId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.datastores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDatastoresIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.datastores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesDatastoresId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.datastores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.datastores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDatastoresIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.datastores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.datastores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesDistributedVirtualPortgroupsKey(
  options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-portgroups', keyArgs] as const
}

export function useGetEntitiesDistributedVirtualPortgroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDistributedVirtualPortgroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.entities['distributed-virtual-portgroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesDistributedVirtualPortgroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['distributed-virtual-portgroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDistributedVirtualPortgroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.entities['distributed-virtual-portgroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesDistributedVirtualPortgroupsIdKey(
  params: Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0],
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-portgroups/{id}', params, keyArgs] as const
}

export function useGetEntitiesDistributedVirtualPortgroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDistributedVirtualPortgroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.entities['distributed-virtual-portgroups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesDistributedVirtualPortgroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['distributed-virtual-portgroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDistributedVirtualPortgroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-portgroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.entities['distributed-virtual-portgroups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesDistributedVirtualSwitchesKey(
  options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-switches', keyArgs] as const
}

export function useGetEntitiesDistributedVirtualSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDistributedVirtualSwitchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.entities['distributed-virtual-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesDistributedVirtualSwitches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['distributed-virtual-switches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDistributedVirtualSwitchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['distributed-virtual-switches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.entities['distributed-virtual-switches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesDistributedVirtualSwitchesIdKey(
  params: Parameters<(typeof client.entities)['distributed-virtual-switches']>[0],
  options?: Parameters<
    ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/distributed-virtual-switches/{id}', params, keyArgs] as const
}

export function useGetEntitiesDistributedVirtualSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['distributed-virtual-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDistributedVirtualSwitchesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.entities['distributed-virtual-switches'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesDistributedVirtualSwitchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['distributed-virtual-switches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesDistributedVirtualSwitchesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.entities)['distributed-virtual-switches']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.entities['distributed-virtual-switches'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesFirewallRulesKey(
  options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewall-rules', keyArgs] as const
}

export function useGetEntitiesFirewallRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFirewallRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['firewall-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesFirewallRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['firewall-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFirewallRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['firewall-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['firewall-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesFirewallRulesIdKey(
  params: Parameters<(typeof client.entities)['firewall-rules']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewall-rules/{id}', params, keyArgs] as const
}

export function useGetEntitiesFirewallRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['firewall-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFirewallRulesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['firewall-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesFirewallRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['firewall-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['firewall-rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFirewallRulesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['firewall-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['firewall-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesFirewallsKey(
  options?: Parameters<typeof client.entities.firewalls.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewalls', keyArgs] as const
}

export function useGetEntitiesFirewalls<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.firewalls.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.firewalls.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.firewalls.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFirewallsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.firewalls.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.firewalls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesFirewalls<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.firewalls.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.firewalls.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.firewalls.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFirewallsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.firewalls.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.firewalls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesFirewallsIdKey(
  params: Parameters<typeof client.entities.firewalls>[0],
  options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/firewalls/{id}', params, keyArgs] as const
}

export function useGetEntitiesFirewallsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.firewalls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFirewallsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.firewalls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesFirewallsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.firewalls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.firewalls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFirewallsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.firewalls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.firewalls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesFlowsKey(options?: Parameters<typeof client.entities.flows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/flows', keyArgs] as const
}

export function useGetEntitiesFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.flows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.flows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesFlowsIdKey(
  params: Parameters<typeof client.entities.flows>[0],
  options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/flows/{id}', params, keyArgs] as const
}

export function useGetEntitiesFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFlowsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFlowsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesFoldersKey(
  options?: Parameters<typeof client.entities.folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/folders', keyArgs] as const
}

export function useGetEntitiesFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesFoldersIdKey(
  params: Parameters<typeof client.entities.folders>[0],
  options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/folders/{id}', params, keyArgs] as const
}

export function useGetEntitiesFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFoldersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesFoldersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesHostsKey(options?: Parameters<typeof client.entities.hosts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/hosts', keyArgs] as const
}

export function useGetEntitiesHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.hosts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.hosts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesHostsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.hosts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesHosts<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.hosts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.hosts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesHostsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.hosts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.hosts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesHostsIdKey(
  params: Parameters<typeof client.entities.hosts>[0],
  options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/hosts/{id}', params, keyArgs] as const
}

export function useGetEntitiesHostsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.hosts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesHostsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.hosts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesHostsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.hosts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.hosts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesHostsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.hosts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.hosts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesIpSetsKey(
  options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/ip-sets', keyArgs] as const
}

export function useGetEntitiesIpSets<
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesIpSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['ip-sets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesIpSets<
  TError = Exclude<Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['ip-sets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesIpSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['ip-sets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['ip-sets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesIpSetsIdKey(
  params: Parameters<(typeof client.entities)['ip-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/ip-sets/{id}', params, keyArgs] as const
}

export function useGetEntitiesIpSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['ip-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesIpSetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['ip-sets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesIpSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['ip-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['ip-sets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesIpSetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['ip-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['ip-sets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesLayer2NetworksKey(
  options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/layer2-networks', keyArgs] as const
}

export function useGetEntitiesLayer2Networks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesLayer2NetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['layer2-networks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesLayer2Networks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['layer2-networks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesLayer2NetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['layer2-networks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['layer2-networks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesLayer2NetworksIdKey(
  params: Parameters<(typeof client.entities)['layer2-networks']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/layer2-networks/{id}', params, keyArgs] as const
}

export function useGetEntitiesLayer2NetworksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['layer2-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesLayer2NetworksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['layer2-networks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesLayer2NetworksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['layer2-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['layer2-networks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesLayer2NetworksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['layer2-networks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['layer2-networks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEntitiesNamesKey() {
  return ['entities', '/entities/names', 'POST'] as const
}

export function usePostEntitiesNames<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.names.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.names.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.entities.names.post>[0]
      options?: Parameters<typeof client.entities.names.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEntitiesNamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.entities.names.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.entities.names.post>[0]
        options?: Parameters<typeof client.entities.names.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.entities.names.post>[0]
            options?: Parameters<typeof client.entities.names.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.entities.names.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEntitiesNamesIdKey(
  params: Parameters<typeof client.entities.names>[0],
  options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/names/{id}', params, keyArgs] as const
}

export function useGetEntitiesNamesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.names>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesNamesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.names(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesNamesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.names>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.names>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesNamesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.names>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.names(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesNsxManagersKey(
  options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/nsx-managers', keyArgs] as const
}

export function useGetEntitiesNsxManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesNsxManagersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['nsx-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesNsxManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['nsx-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesNsxManagersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['nsx-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['nsx-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesNsxManagersIdKey(
  params: Parameters<(typeof client.entities)['nsx-managers']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/nsx-managers/{id}', params, keyArgs] as const
}

export function useGetEntitiesNsxManagersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['nsx-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesNsxManagersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['nsx-managers'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesNsxManagersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['nsx-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['nsx-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesNsxManagersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['nsx-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['nsx-managers'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesProblemsKey(
  options?: Parameters<typeof client.entities.problems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/problems', keyArgs] as const
}

export function useGetEntitiesProblems<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.problems.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.problems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.problems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesProblemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.problems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.problems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesProblems<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.problems.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.problems.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.problems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesProblemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.problems.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.problems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesProblemsIdKey(
  params: Parameters<typeof client.entities.problems>[0],
  options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/problems/{id}', params, keyArgs] as const
}

export function useGetEntitiesProblemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.problems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesProblemsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.problems(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesProblemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.problems>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.problems>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesProblemsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.problems>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.problems(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesSecurityGroupsKey(
  options?: Parameters<(typeof client.entities)['security-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-groups', keyArgs] as const
}

export function useGetEntitiesSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['security-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesSecurityGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['security-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['security-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesSecurityGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['security-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['security-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesSecurityGroupsIdKey(
  params: Parameters<(typeof client.entities)['security-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-groups/{id}', params, keyArgs] as const
}

export function useGetEntitiesSecurityGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['security-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesSecurityGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['security-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesSecurityGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['security-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['security-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesSecurityGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['security-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['security-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesSecurityTagsKey(
  options?: Parameters<(typeof client.entities)['security-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-tags', keyArgs] as const
}

export function useGetEntitiesSecurityTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['security-tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesSecurityTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['security-tags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesSecurityTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['security-tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesSecurityTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['security-tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['security-tags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesSecurityTagsIdKey(
  params: Parameters<(typeof client.entities)['security-tags']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/security-tags/{id}', params, keyArgs] as const
}

export function useGetEntitiesSecurityTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['security-tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesSecurityTagsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['security-tags'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesSecurityTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['security-tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['security-tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesSecurityTagsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['security-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['security-tags'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesServiceGroupsKey(
  options?: Parameters<(typeof client.entities)['service-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/service-groups', keyArgs] as const
}

export function useGetEntitiesServiceGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['service-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesServiceGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['service-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesServiceGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['service-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesServiceGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['service-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['service-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesServiceGroupsIdKey(
  params: Parameters<(typeof client.entities)['service-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/service-groups/{id}', params, keyArgs] as const
}

export function useGetEntitiesServiceGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['service-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesServiceGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['service-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesServiceGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['service-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['service-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesServiceGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['service-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['service-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesServicesKey(
  options?: Parameters<typeof client.entities.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/services', keyArgs] as const
}

export function useGetEntitiesServices<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesServicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesServices<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesServicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesServicesIdKey(
  params: Parameters<typeof client.entities.services>[0],
  options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/services/{id}', params, keyArgs] as const
}

export function useGetEntitiesServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesServicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesServicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVcDatacentersKey(
  options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vc-datacenters', keyArgs] as const
}

export function useGetEntitiesVcDatacenters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVcDatacentersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['vc-datacenters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVcDatacenters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['vc-datacenters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVcDatacentersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['vc-datacenters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['vc-datacenters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVcDatacentersIdKey(
  params: Parameters<(typeof client.entities)['vc-datacenters']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vc-datacenters/{id}', params, keyArgs] as const
}

export function useGetEntitiesVcDatacentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['vc-datacenters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVcDatacentersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['vc-datacenters'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVcDatacentersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['vc-datacenters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVcDatacentersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['vc-datacenters']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['vc-datacenters'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVcenterManagersKey(
  options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vcenter-managers', keyArgs] as const
}

export function useGetEntitiesVcenterManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVcenterManagersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['vcenter-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVcenterManagers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.entities)['vcenter-managers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVcenterManagersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.entities)['vcenter-managers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['vcenter-managers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVcenterManagersIdKey(
  params: Parameters<(typeof client.entities)['vcenter-managers']>[0],
  options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vcenter-managers/{id}', params, keyArgs] as const
}

export function useGetEntitiesVcenterManagersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['vcenter-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVcenterManagersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['vcenter-managers'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVcenterManagersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.entities)['vcenter-managers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVcenterManagersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.entities)['vcenter-managers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities['vcenter-managers'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVmknicsKey(
  options?: Parameters<typeof client.entities.vmknics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vmknics', keyArgs] as const
}

export function useGetEntitiesVmknics<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vmknics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.vmknics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVmknicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vmknics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVmknics<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vmknics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.vmknics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVmknicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.vmknics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vmknics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVmknicsIdKey(
  params: Parameters<typeof client.entities.vmknics>[0],
  options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vmknics/{id}', params, keyArgs] as const
}

export function useGetEntitiesVmknicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vmknics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVmknicsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vmknics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVmknicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vmknics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.vmknics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVmknicsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vmknics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vmknics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVmsKey(options?: Parameters<typeof client.entities.vms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vms', keyArgs] as const
}

export function useGetEntitiesVms<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.vms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVms<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.vms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVmsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.vms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVmsIdKey(
  params: Parameters<typeof client.entities.vms>[0],
  options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vms/{id}', params, keyArgs] as const
}

export function useGetEntitiesVmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVmsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVmsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.vms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVmsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVnicsKey(options?: Parameters<typeof client.entities.vnics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vnics', keyArgs] as const
}

export function useGetEntitiesVnics<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vnics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.vnics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVnicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vnics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVnics<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.vnics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.entities.vnics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVnicsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.entities.vnics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vnics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEntitiesVnicsIdKey(
  params: Parameters<typeof client.entities.vnics>[0],
  options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entities', '/entities/vnics/{id}', params, keyArgs] as const
}

export function useGetEntitiesVnicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vnics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVnicsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vnics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEntitiesVnicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.entities.vnics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.entities.vnics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEntitiesVnicsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.entities.vnics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.entities.vnics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsApplicationsKey(
  options?: Parameters<typeof client.groups.applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/applications', keyArgs] as const
}

export function useGetGroupsApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.groups.applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.groups.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.groups.applications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupsApplicationsKey() {
  return ['groups', '/groups/applications', 'POST'] as const
}

export function usePostGroupsApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.applications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.groups.applications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.groups.applications.post>[0]
      options?: Parameters<typeof client.groups.applications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.groups.applications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.groups.applications.post>[0]
        options?: Parameters<typeof client.groups.applications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.groups.applications.post>[0]
            options?: Parameters<typeof client.groups.applications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups.applications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsApplicationsIdKey(
  params: Parameters<typeof client.groups.applications>[0],
) {
  return ['groups', '/groups/applications/{id}', params] as const
}

export function useGetGroupsApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsApplicationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsApplicationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGroupsApplicationsIdKey() {
  return ['groups', '/groups/applications/{id}', 'DELETE'] as const
}

export function useDeleteGroupsApplicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupsApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups.applications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups
          .applications(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsApplicationsIdTiersKey(
  params: Parameters<typeof client.groups.applications>[0],
) {
  return ['groups', '/groups/applications/{id}/tiers', params] as const
}

export function useGetGroupsApplicationsIdTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsApplicationsIdTiersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.applications(params).tiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsApplicationsIdTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsApplicationsIdTiersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.applications(params).tiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupsApplicationsIdTiersKey() {
  return ['groups', '/groups/applications/{id}/tiers', 'POST'] as const
}

export function usePostGroupsApplicationsIdTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsApplicationsIdTiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.applications>['tiers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups.applications>['tiers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups
          .applications(params)
          .tiers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsApplicationsIdTiersTierIdKey(
  params: Parameters<typeof client.groups.applications>[0],
  params2: Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
) {
  return ['groups', '/groups/applications/{id}/tiers/{tier-id}', params, params2] as const
}

export function useGetGroupsApplicationsIdTiersTierId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  params2: Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsApplicationsIdTiersTierIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups
          .applications(params)
          .tiers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsApplicationsIdTiersTierId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  params2: Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsApplicationsIdTiersTierIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups
          .applications(params)
          .tiers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGroupsApplicationsIdTiersTierIdKey() {
  return ['groups', '/groups/applications/{id}/tiers/{tier-id}', 'DELETE'] as const
}

export function useDeleteGroupsApplicationsIdTiersTierId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.applications>[0],
  params2: Parameters<ReturnType<typeof client.groups.applications>['tiers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupsApplicationsIdTiersTierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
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
              ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups.applications>['tiers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.groups
          .applications(params)
          .tiers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsTiersTierIdKey(params: Parameters<typeof client.groups.tiers>[0]) {
  return ['groups', '/groups/tiers/{tier-id}', params] as const
}

export function useGetGroupsTiersTierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.tiers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.groups.tiers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsTiersTierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.tiers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsTiersTierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.tiers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.groups.tiers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsTiersTierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.tiers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups.tiers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInfoVersionKey() {
  return ['info', '/info/version'] as const
}

export function useGetInfoVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.info.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInfoVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.info.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInfoVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.info.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.info.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInfoVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.info.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.info.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInfraNodesKey() {
  return ['infra', '/infra/nodes'] as const
}

export function useGetInfraNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.infra.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.infra.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInfraNodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.infra.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInfraNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.infra.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.infra.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInfraNodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.infra.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.infra.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInfraNodesIdKey(params: Parameters<typeof client.infra.nodes>[0]) {
  return ['infra', '/infra/nodes/{id}', params] as const
}

export function useGetInfraNodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.infra.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.infra.nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInfraNodesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.infra.nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInfraNodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.infra.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.infra.nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInfraNodesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.infra.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.infra.nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMicroSegRecommendedRulesKey() {
  return ['micro-seg', '/micro-seg/recommended-rules', 'POST'] as const
}

export function usePostMicroSegRecommendedRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[0]
      options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMicroSegRecommendedRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[0]
        options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[0]
            options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['micro-seg']['recommended-rules'].post(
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

export function getPostMicroSegRecommendedRulesNsxKey() {
  return ['micro-seg', '/micro-seg/recommended-rules/nsx', 'POST'] as const
}

export function usePostMicroSegRecommendedRulesNsx<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[0]
      options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMicroSegRecommendedRulesNsxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[0]
        options?: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['micro-seg']['recommended-rules']['nsx']['post']>[0]
            options?: Parameters<
              (typeof client)['micro-seg']['recommended-rules']['nsx']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['micro-seg']['recommended-rules'].nsx.post(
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

export function getPostSearchKey() {
  return ['search', '/search', 'POST'] as const
}

export function usePostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.post>[0]
        options?: Parameters<typeof client.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.post>[0]
            options?: Parameters<typeof client.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
