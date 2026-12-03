import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTagmanagerKey() {
  return ['tagmanager'] as const
}

export function getGetTagmanagerV2AccountsKey(
  options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/accounts', keyArgs] as const
}

export function useGetTagmanagerV2Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2AccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagmanagerV2AccountsContainersLookupKey(
  options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/accounts/containers:lookup', keyArgs] as const
}

export function useGetTagmanagerV2AccountsContainersLookup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2AccountsContainersLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.tagmanager.v2.accounts['containers:lookup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2AccountsContainersLookup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2AccountsContainersLookupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.tagmanager.v2.accounts['containers:lookup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentBuiltInVariablesKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/built_in_variables', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentBuiltInVariables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentBuiltInVariablesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .built_in_variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentBuiltInVariables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentBuiltInVariablesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .built_in_variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentBuiltInVariablesKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/built_in_variables', 'POST'] as const
}

export function usePostTagmanagerV2ParentBuiltInVariables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentBuiltInVariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']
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
              ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .built_in_variables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentClientsKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/clients', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentClientsKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/clients', 'POST'] as const
}

export function usePostTagmanagerV2ParentClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .clients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentContainersKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/containers', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentContainers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentContainersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).containers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentContainers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentContainersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).containers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentContainersKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/containers', 'POST'] as const
}

export function usePostTagmanagerV2ParentContainers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentContainersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .containers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentDestinationsKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/destinations', params] as const
}

export function useGetTagmanagerV2ParentDestinations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentDestinations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentDestinationsLinkKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/destinations:link', 'POST'] as const
}

export function usePostTagmanagerV2ParentDestinationsLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentDestinationsLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']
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
              ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          ['destinations:link'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentEnvironmentsKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/environments', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentEnvironmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentEnvironmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentEnvironmentsKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/environments', 'POST'] as const
}

export function usePostTagmanagerV2ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentFoldersKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/folders', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentFoldersKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/folders', 'POST'] as const
}

export function usePostTagmanagerV2ParentFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentGtagConfigKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/gtag_config', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentGtagConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentGtagConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).gtag_config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentGtagConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentGtagConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).gtag_config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentGtagConfigKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/gtag_config', 'POST'] as const
}

export function usePostTagmanagerV2ParentGtagConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentGtagConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .gtag_config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentTagsKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/tags', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentTagsKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/tags', 'POST'] as const
}

export function usePostTagmanagerV2ParentTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager.v2(params).tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentTemplatesKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/templates', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentTemplatesKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/templates', 'POST'] as const
}

export function usePostTagmanagerV2ParentTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentTriggersKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/triggers', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentTriggersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentTriggersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentTriggersKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/triggers', 'POST'] as const
}

export function usePostTagmanagerV2ParentTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .triggers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentUserPermissionsKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/user_permissions', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentUserPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentUserPermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .user_permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentUserPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentUserPermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .user_permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentUserPermissionsKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/user_permissions', 'POST'] as const
}

export function usePostTagmanagerV2ParentUserPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentUserPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .user_permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentVariablesKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/variables', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentVariablesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentVariablesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentVariablesKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/variables', 'POST'] as const
}

export function usePostTagmanagerV2ParentVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentVariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .variables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentVersionHeadersKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/version_headers', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentVersionHeaders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentVersionHeadersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .version_headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentVersionHeaders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentVersionHeadersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .version_headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentVersionHeadersLatestKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/version_headers:latest', params] as const
}

export function useGetTagmanagerV2ParentVersionHeadersLatest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentVersionHeadersLatestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          ['version_headers:latest'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentVersionHeadersLatest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentVersionHeadersLatestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          ['version_headers:latest'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentVersionsLiveKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/versions:live', params] as const
}

export function useGetTagmanagerV2ParentVersionsLive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentVersionsLiveKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          ['versions:live'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentVersionsLive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentVersionsLiveKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager
          .v2(params)
          ['versions:live'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentWorkspacesKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/workspaces', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentWorkspacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentWorkspacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentWorkspacesKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/workspaces', 'POST'] as const
}

export function usePostTagmanagerV2ParentWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          .workspaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2ParentZonesKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/zones', params, keyArgs] as const
}

export function useGetTagmanagerV2ParentZones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentZonesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).zones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2ParentZones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2ParentZonesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).zones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagmanagerV2ParentZonesKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/zones', 'POST'] as const
}

export function usePostTagmanagerV2ParentZones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2ParentZonesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager.v2(params).zones.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2PathKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{path}', params, keyArgs] as const
}

export function useGetTagmanagerV2Path<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2PathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2Path<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2PathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTagmanagerV2PathKey() {
  return ['tagmanager', '/tagmanager/v2/{path}', 'PUT'] as const
}

export function usePutTagmanagerV2Path<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTagmanagerV2PathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager.v2(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTagmanagerV2PathKey() {
  return ['tagmanager', '/tagmanager/v2/{path}', 'DELETE'] as const
}

export function useDeleteTagmanagerV2Path<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTagmanagerV2PathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager.v2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagmanagerV2PathBuiltInVariablesRevertKey() {
  return ['tagmanager', '/tagmanager/v2/{path}/built_in_variables:revert', 'POST'] as const
}

export function usePostTagmanagerV2PathBuiltInVariablesRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagmanagerV2PathBuiltInVariablesRevertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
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
              ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tagmanager
          .v2(params)
          ['built_in_variables:revert'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagmanagerV2PathStatusKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
) {
  return ['tagmanager', '/tagmanager/v2/{path}/status', params] as const
}

export function useGetTagmanagerV2PathStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2PathStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagmanagerV2PathStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagmanagerV2PathStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tagmanager.v2(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
