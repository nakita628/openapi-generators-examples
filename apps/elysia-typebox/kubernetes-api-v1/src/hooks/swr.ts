import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1IndexKey() {
  return ['api', '/api/v1/'] as const
}

export function useGetApiV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ComponentstatusesKey() {
  return ['api', '/api/v1/componentstatuses'] as const
}

export function useGetApiV1Componentstatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.componentstatuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ComponentstatusesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.componentstatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Componentstatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.componentstatuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ComponentstatusesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.componentstatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ComponentstatusesNameKey(
  params: Parameters<typeof client.api.v1.componentstatuses>[0],
) {
  return ['api', '/api/v1/componentstatuses/{name}', params] as const
}

export function useGetApiV1ComponentstatusesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.componentstatuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.componentstatuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ComponentstatusesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.componentstatuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ComponentstatusesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.componentstatuses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.componentstatuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ComponentstatusesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.componentstatuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ConfigmapsKey() {
  return ['api', '/api/v1/configmaps'] as const
}

export function useGetApiV1Configmaps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.configmaps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.configmaps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.configmaps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ConfigmapsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.configmaps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Configmaps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.configmaps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.configmaps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.configmaps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ConfigmapsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.configmaps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EndpointsKey() {
  return ['api', '/api/v1/endpoints'] as const
}

export function useGetApiV1Endpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1EndpointsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Endpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1EndpointsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EventsKey() {
  return ['api', '/api/v1/events'] as const
}

export function useGetApiV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1EventsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1EventsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LimitrangesKey() {
  return ['api', '/api/v1/limitranges'] as const
}

export function useGetApiV1Limitranges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.limitranges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.limitranges.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.limitranges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LimitrangesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.limitranges.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.limitranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Limitranges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.limitranges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.limitranges.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.limitranges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LimitrangesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.limitranges.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.limitranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesKey(
  options?: Parameters<typeof client.api.v1.namespaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces', keyArgs] as const
}

export function useGetApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.namespaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.namespaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesKey() {
  return ['api', '/api/v1/namespaces', 'POST'] as const
}

export function usePostApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.namespaces.post>[0]
      options?: Parameters<typeof client.api.v1.namespaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.namespaces.post>[0]
        options?: Parameters<typeof client.api.v1.namespaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.namespaces.post>[0]
            options?: Parameters<typeof client.api.v1.namespaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.namespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceBindingsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/bindings', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceBindings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceBindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .bindings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceConfigmapsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/configmaps', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceConfigmapsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceConfigmapsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceConfigmapsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceConfigmapsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .configmaps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceConfigmapsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceConfigmapsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .configmaps.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceConfigmapsNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceConfigmapsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .configmaps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceConfigmapsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .configmaps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceConfigmapsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceConfigmapsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .configmaps(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceConfigmapsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceConfigmapsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .configmaps(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceConfigmapsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceConfigmapsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .configmaps(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceEndpointsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/endpoints', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceEndpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceEndpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceEndpointsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceEndpointsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .endpoints.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceEndpointsNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceEndpointsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .endpoints(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceEndpointsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .endpoints(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceEndpointsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceEndpointsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .endpoints(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceEndpointsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceEndpointsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .endpoints(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceEndpointsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceEndpointsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .endpoints(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceEventsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/events', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceEventsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceEventsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .events.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceEventsNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/events/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceEventsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceEventsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceEventsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceEventsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .events(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceEventsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceEventsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .events(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceEventsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceEventsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .events(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceLimitrangesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/limitranges', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceLimitranges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceLimitrangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceLimitranges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceLimitrangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceLimitrangesKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceLimitranges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceLimitrangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceLimitrangesKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceLimitranges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceLimitrangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']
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
              ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceLimitrangesNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceLimitrangesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceLimitrangesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceLimitrangesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceLimitrangesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceLimitrangesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceLimitrangesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceLimitrangesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceLimitrangesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .limitranges(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePersistentvolumeclaimsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespacePersistentvolumeclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePersistentvolumeclaimsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePersistentvolumeclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePersistentvolumeclaimsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePersistentvolumeclaimsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePersistentvolumeclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePersistentvolumeclaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespacePersistentvolumeclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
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
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePersistentvolumeclaimsNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePersistentvolumeclaimsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePersistentvolumeclaimsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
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
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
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
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}/status',
    'PUT',
  ] as const
}

export function usePutApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['put']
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
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['patch']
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
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/pods', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespacePods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespacePodsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespacePods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespacePodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePodsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePodsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespacePodsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespacePodsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePodsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePodsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameAttachKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/attach', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsNameAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameAttachKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .attach.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameAttachKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .attach.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodsNameAttachKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/attach', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePodsNameAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodsNameAttachKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .attach.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodsNameBindingKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/binding', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePodsNameBinding<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodsNameBindingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .binding.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameDynamicKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/dynamic', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsNameDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameDynamicKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .dynamic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameDynamicKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .dynamic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePodsNameDynamicKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/dynamic', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePodsNameDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePodsNameDynamicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .dynamic.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePodsNameDynamicKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/dynamic', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePodsNameDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePodsNameDynamicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .dynamic.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameEphemeralcontainersKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/ephemeralcontainers',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespacePodsNameEphemeralcontainers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['pods']
            >['ephemeralcontainers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['ephemeralcontainers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameEphemeralcontainersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['pods']
            >['ephemeralcontainers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .ephemeralcontainers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameEphemeralcontainers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['pods']
            >['ephemeralcontainers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['ephemeralcontainers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameEphemeralcontainersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['pods']
            >['ephemeralcontainers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .ephemeralcontainers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePodsNameEphemeralcontainersKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/ephemeralcontainers', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePodsNameEphemeralcontainers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['pods']
            >['ephemeralcontainers']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePodsNameEphemeralcontainersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['pods']
            >['ephemeralcontainers']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['put']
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
                ReturnType<typeof client.api.v1.namespaces>['pods']
              >['ephemeralcontainers']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['pods']
              >['ephemeralcontainers']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .ephemeralcontainers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePodsNameEphemeralcontainersKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/ephemeralcontainers', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePodsNameEphemeralcontainers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['pods']
            >['ephemeralcontainers']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePodsNameEphemeralcontainersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['pods']
            >['ephemeralcontainers']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['patch']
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
                ReturnType<typeof client.api.v1.namespaces>['pods']
              >['ephemeralcontainers']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['pods']
              >['ephemeralcontainers']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .ephemeralcontainers.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodsNameEvictionKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/eviction', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePodsNameEviction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodsNameEvictionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .eviction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameExecKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/exec', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsNameExec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameExecKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .exec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameExec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameExecKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .exec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodsNameExecKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/exec', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePodsNameExec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodsNameExecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .exec.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameLogKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/log', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsNameLog<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameLogKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameLog<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameLogKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNamePortforwardKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/portforward', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsNamePortforward<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNamePortforwardKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .portforward.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNamePortforward<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNamePortforwardKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .portforward.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodsNamePortforwardKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/portforward', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePodsNamePortforward<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodsNamePortforwardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .portforward.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameProxyKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameProxyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameProxyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePodsNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePodsNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodsNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodsNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespacePodsNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespacePodsNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsApiV1NamespacesNamespacePodsNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'OPTIONS'] as const
}

export function useOptionsApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsApiV1NamespacesNamespacePodsNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadApiV1NamespacesNamespacePodsNameProxyKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', params, params2] as const
}

export function useHeadApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NamespacesNamespacePodsNameProxyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NamespacesNamespacePodsNameProxyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePodsNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePodsNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameProxyPathKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameProxyPathKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameProxyPathKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePodsNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePodsNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodsNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodsNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespacePodsNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespacePodsNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsApiV1NamespacesNamespacePodsNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'OPTIONS'] as const
}

export function useOptionsApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['options']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsApiV1NamespacesNamespacePodsNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadApiV1NamespacesNamespacePodsNameProxyPathKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}',
    params,
    params2,
    params3,
  ] as const
}

export function useHeadApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NamespacesNamespacePodsNameProxyPathKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NamespacesNamespacePodsNameProxyPathKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePodsNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePodsNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .proxy(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameResizeKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/resize', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsNameResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameResizeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .resize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameResizeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .resize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePodsNameResizeKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/resize', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePodsNameResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePodsNameResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .resize.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePodsNameResizeKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/resize', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePodsNameResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePodsNameResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .resize.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodsNameStatusKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/status', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePodsNameStatusKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/status', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePodsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePodsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePodsNameStatusKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/status', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePodsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePodsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .pods(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodtemplatesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespacePodtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodtemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodtemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespacePodtemplatesKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates', 'POST'] as const
}

export function usePostApiV1NamespacesNamespacePodtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespacePodtemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespacePodtemplatesKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespacePodtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespacePodtemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']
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
              ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespacePodtemplatesNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodtemplatesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespacePodtemplatesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespacePodtemplatesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespacePodtemplatesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespacePodtemplatesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespacePodtemplatesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespacePodtemplatesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespacePodtemplatesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .podtemplates(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceReplicationcontrollersKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceReplicationcontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceReplicationcontrollersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceReplicationcontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceReplicationcontrollersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceReplicationcontrollersKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceReplicationcontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceReplicationcontrollersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceReplicationcontrollersKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceReplicationcontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceReplicationcontrollersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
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
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceReplicationcontrollersNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceReplicationcontrollersNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceReplicationcontrollersNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceReplicationcontrollersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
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
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceReplicationcontrollersNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceReplicationcontrollersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceReplicationcontrollersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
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
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceReplicationcontrollersNameScaleKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/scale',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceReplicationcontrollersNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
      >['scale']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceReplicationcontrollersNameScaleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .scale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceReplicationcontrollersNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
      >['scale']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceReplicationcontrollersNameScaleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['scale']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .scale.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameScaleKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/scale',
    'PUT',
  ] as const
}

export function usePutApiV1NamespacesNamespaceReplicationcontrollersNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceReplicationcontrollersNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['put']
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
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['scale']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .scale.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameScaleKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/scale',
    'PATCH',
  ] as const
}

export function usePatchApiV1NamespacesNamespaceReplicationcontrollersNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['scale']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceReplicationcontrollersNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['scale']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['patch']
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
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['scale']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['scale']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .scale.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceReplicationcontrollersNameStatusKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceReplicationcontrollersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceReplicationcontrollersNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceReplicationcontrollersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceReplicationcontrollersNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameStatusKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/status',
    'PUT',
  ] as const
}

export function usePutApiV1NamespacesNamespaceReplicationcontrollersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceReplicationcontrollersNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['put']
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
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameStatusKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApiV1NamespacesNamespaceReplicationcontrollersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceReplicationcontrollersNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['patch']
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
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .replicationcontrollers(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceResourcequotasKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceResourcequotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceResourcequotasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceResourcequotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceResourcequotasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceResourcequotasKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceResourcequotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceResourcequotasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceResourcequotasKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceResourcequotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceResourcequotasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']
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
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceResourcequotasNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceResourcequotasNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceResourcequotasNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceResourcequotasNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceResourcequotasNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceResourcequotasNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceResourcequotasNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceResourcequotasNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceResourcequotasNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceResourcequotasNameStatusKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/resourcequotas/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApiV1NamespacesNamespaceResourcequotasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceResourcequotasNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceResourcequotasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceResourcequotasNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceResourcequotasNameStatusKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}/status', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceResourcequotasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceResourcequotasNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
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
                ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceResourcequotasNameStatusKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}/status', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceResourcequotasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceResourcequotasNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
          >['status']['patch']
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
                ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .resourcequotas(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceSecretsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/secrets', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSecretsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSecretsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceSecretsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .secrets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceSecretsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .secrets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceSecretsNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/secrets/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSecretsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .secrets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceSecretsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .secrets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceSecretsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceSecretsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .secrets(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceSecretsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceSecretsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .secrets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceSecretsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceSecretsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .secrets(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceServiceaccountsKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServiceaccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServiceaccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceServiceaccountsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceServiceaccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']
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
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceServiceaccountsKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceServiceaccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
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
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceServiceaccountsNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServiceaccountsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServiceaccountsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceServiceaccountsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceServiceaccountsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceServiceaccountsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceServiceaccountsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceServiceaccountsNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceServiceaccountsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceServiceaccountsNameTokenKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}/token', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceServiceaccountsNameToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['token']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
            >['token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
          >['token']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
          >['token']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceServiceaccountsNameTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
            >['token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
          >['token']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
          >['token']['post']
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
                ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
              >['token']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
              >['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .serviceaccounts(params2)
          .token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceServicesKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/services', params, keyArgs] as const
}

export function useGetApiV1NamespacesNamespaceServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceServicesKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceServicesKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['services']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceServicesNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceServicesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceServicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceServicesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceServicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceServicesNameKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceServicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceServicesNameProxyKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesNameProxyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesNameProxyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceServicesNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceServicesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceServicesNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceServicesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceServicesNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceServicesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsApiV1NamespacesNamespaceServicesNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'OPTIONS'] as const
}

export function useOptionsApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsApiV1NamespacesNamespaceServicesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['services']
              >['proxy']['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadApiV1NamespacesNamespaceServicesNameProxyKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', params, params2] as const
}

export function useHeadApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NamespacesNamespaceServicesNameProxyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NamespacesNamespaceServicesNameProxyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceServicesNameProxyKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceServicesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceServicesNameProxyPathKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesNameProxyPathKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesNameProxyPathKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceServicesNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceServicesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NamespacesNamespaceServicesNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'POST'] as const
}

export function usePostApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NamespacesNamespaceServicesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNamespaceServicesNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNamespaceServicesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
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
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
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
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsApiV1NamespacesNamespaceServicesNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'OPTIONS'] as const
}

export function useOptionsApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['options']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsApiV1NamespacesNamespaceServicesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadApiV1NamespacesNamespaceServicesNameProxyPathKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}',
    params,
    params2,
    params3,
  ] as const
}

export function useHeadApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
      >['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NamespacesNamespaceServicesNameProxyPathKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['head']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
      >['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NamespacesNamespaceServicesNameProxyPathKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceServicesNameProxyPathKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceServicesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .proxy(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNamespaceServicesNameStatusKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
) {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/status', params, params2] as const
}

export function useGetApiV1NamespacesNamespaceServicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNamespaceServicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNamespaceServicesNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNamespaceServicesNameStatusKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/status', 'PUT'] as const
}

export function usePutApiV1NamespacesNamespaceServicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNamespaceServicesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNamespaceServicesNameStatusKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/status', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNamespaceServicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNamespaceServicesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .services(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNameKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
) {
  return ['api', '/api/v1/namespaces/{name}', params] as const
}

export function useGetApiV1NamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNameKey() {
  return ['api', '/api/v1/namespaces/{name}', 'PUT'] as const
}

export function usePutApiV1NamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.namespaces(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NamespacesNameKey() {
  return ['api', '/api/v1/namespaces/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NamespacesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.namespaces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNameKey() {
  return ['api', '/api/v1/namespaces/{name}', 'PATCH'] as const
}

export function usePatchApiV1NamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.namespaces(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1NamespacesNameFinalizeKey() {
  return ['api', '/api/v1/namespaces/{name}/finalize', 'PUT'] as const
}

export function usePutApiV1NamespacesNameFinalize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNameFinalizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .finalize.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NamespacesNameStatusKey(
  params: Parameters<typeof client.api.v1.namespaces>[0],
) {
  return ['api', '/api/v1/namespaces/{name}/status', params] as const
}

export function useGetApiV1NamespacesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NamespacesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NamespacesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.namespaces(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NamespacesNameStatusKey() {
  return ['api', '/api/v1/namespaces/{name}/status', 'PUT'] as const
}

export function usePutApiV1NamespacesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NamespacesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NamespacesNameStatusKey() {
  return ['api', '/api/v1/namespaces/{name}/status', 'PATCH'] as const
}

export function usePatchApiV1NamespacesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NamespacesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .namespaces(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NodesKey(options?: Parameters<typeof client.api.v1.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nodes', keyArgs] as const
}

export function useGetApiV1Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NodesKey() {
  return ['api', '/api/v1/nodes', 'POST'] as const
}

export function usePostApiV1Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.nodes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.nodes.post>[0]
      options?: Parameters<typeof client.api.v1.nodes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.nodes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.nodes.post>[0]
        options?: Parameters<typeof client.api.v1.nodes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.nodes.post>[0]
            options?: Parameters<typeof client.api.v1.nodes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NodesKey() {
  return ['api', '/api/v1/nodes', 'DELETE'] as const
}

export function useDeleteApiV1Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.nodes.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.nodes.delete>[0]
      options?: Parameters<typeof client.api.v1.nodes.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.nodes.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.nodes.delete>[0]
        options?: Parameters<typeof client.api.v1.nodes.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.nodes.delete>[0]
            options?: Parameters<typeof client.api.v1.nodes.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NodesNameKey(params: Parameters<typeof client.api.v1.nodes>[0]) {
  return ['api', '/api/v1/nodes/{name}', params] as const
}

export function useGetApiV1NodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NodesNameKey() {
  return ['api', '/api/v1/nodes/{name}', 'PUT'] as const
}

export function usePutApiV1NodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NodesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NodesNameKey() {
  return ['api', '/api/v1/nodes/{name}', 'DELETE'] as const
}

export function useDeleteApiV1NodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NodesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NodesNameKey() {
  return ['api', '/api/v1/nodes/{name}', 'PATCH'] as const
}

export function usePatchApiV1NodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NodesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NodesNameProxyKey(params: Parameters<typeof client.api.v1.nodes>[0]) {
  return ['api', '/api/v1/nodes/{name}/proxy', params] as const
}

export function useGetApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesNameProxyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesNameProxyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NodesNameProxyKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'PUT'] as const
}

export function usePutApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NodesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes(params).proxy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NodesNameProxyKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'POST'] as const
}

export function usePostApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NodesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes(params).proxy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NodesNameProxyKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'DELETE'] as const
}

export function useDeleteApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NodesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .nodes(params)
          .proxy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsApiV1NodesNameProxyKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'OPTIONS'] as const
}

export function useOptionsApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsApiV1NodesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes(params).proxy.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadApiV1NodesNameProxyKey(params: Parameters<typeof client.api.v1.nodes>[0]) {
  return ['api', '/api/v1/nodes/{name}/proxy', params] as const
}

export function useHeadApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NodesNameProxyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).proxy.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NodesNameProxyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).proxy.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1NodesNameProxyKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'PATCH'] as const
}

export function usePatchApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NodesNameProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes(params).proxy.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NodesNameProxyPathKey(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
) {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', params, params2] as const
}

export function useGetApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesNameProxyPathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).proxy(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesNameProxyPathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).proxy(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NodesNameProxyPathKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'PUT'] as const
}

export function usePutApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NodesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .nodes(params)
          .proxy(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NodesNameProxyPathKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'POST'] as const
}

export function usePostApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NodesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>[1]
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
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .nodes(params)
          .proxy(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NodesNameProxyPathKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'DELETE'] as const
}

export function useDeleteApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NodesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .nodes(params)
          .proxy(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsApiV1NodesNameProxyPathKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'OPTIONS'] as const
}

export function useOptionsApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsApiV1NodesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .nodes(params)
          .proxy(params2)
          .options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadApiV1NodesNameProxyPathKey(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
) {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', params, params2] as const
}

export function useHeadApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NodesNameProxyPathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).proxy(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadApiV1NodesNameProxyPathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).proxy(params2).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1NodesNameProxyPathKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'PATCH'] as const
}

export function usePatchApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NodesNameProxyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .nodes(params)
          .proxy(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NodesNameStatusKey(params: Parameters<typeof client.api.v1.nodes>[0]) {
  return ['api', '/api/v1/nodes/{name}/status', params] as const
}

export function useGetApiV1NodesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NodesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NodesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.nodes(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NodesNameStatusKey() {
  return ['api', '/api/v1/nodes/{name}/status', 'PUT'] as const
}

export function usePutApiV1NodesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NodesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.nodes(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1NodesNameStatusKey() {
  return ['api', '/api/v1/nodes/{name}/status', 'PATCH'] as const
}

export function usePatchApiV1NodesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.nodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1NodesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .nodes(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PersistentvolumeclaimsKey() {
  return ['api', '/api/v1/persistentvolumeclaims'] as const
}

export function useGetApiV1Persistentvolumeclaims<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.persistentvolumeclaims.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PersistentvolumeclaimsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.persistentvolumeclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Persistentvolumeclaims<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.persistentvolumeclaims.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PersistentvolumeclaimsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.persistentvolumeclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PersistentvolumesKey(
  options?: Parameters<typeof client.api.v1.persistentvolumes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/persistentvolumes', keyArgs] as const
}

export function useGetApiV1Persistentvolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.persistentvolumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PersistentvolumesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.persistentvolumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Persistentvolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.persistentvolumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PersistentvolumesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.persistentvolumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PersistentvolumesKey() {
  return ['api', '/api/v1/persistentvolumes', 'POST'] as const
}

export function usePostApiV1Persistentvolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.persistentvolumes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.persistentvolumes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.persistentvolumes.post>[0]
      options?: Parameters<typeof client.api.v1.persistentvolumes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PersistentvolumesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.persistentvolumes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.persistentvolumes.post>[0]
        options?: Parameters<typeof client.api.v1.persistentvolumes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.persistentvolumes.post>[0]
            options?: Parameters<typeof client.api.v1.persistentvolumes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.persistentvolumes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PersistentvolumesKey() {
  return ['api', '/api/v1/persistentvolumes', 'DELETE'] as const
}

export function useDeleteApiV1Persistentvolumes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.persistentvolumes.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.persistentvolumes.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.persistentvolumes.delete>[0]
      options?: Parameters<typeof client.api.v1.persistentvolumes.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PersistentvolumesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.persistentvolumes.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.persistentvolumes.delete>[0]
        options?: Parameters<typeof client.api.v1.persistentvolumes.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.persistentvolumes.delete>[0]
            options?: Parameters<typeof client.api.v1.persistentvolumes.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.persistentvolumes.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PersistentvolumesNameKey(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
) {
  return ['api', '/api/v1/persistentvolumes/{name}', params] as const
}

export function useGetApiV1PersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PersistentvolumesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.persistentvolumes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PersistentvolumesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.persistentvolumes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PersistentvolumesNameKey() {
  return ['api', '/api/v1/persistentvolumes/{name}', 'PUT'] as const
}

export function usePutApiV1PersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PersistentvolumesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .persistentvolumes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PersistentvolumesNameKey() {
  return ['api', '/api/v1/persistentvolumes/{name}', 'DELETE'] as const
}

export function useDeleteApiV1PersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PersistentvolumesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .persistentvolumes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1PersistentvolumesNameKey() {
  return ['api', '/api/v1/persistentvolumes/{name}', 'PATCH'] as const
}

export function usePatchApiV1PersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1PersistentvolumesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .persistentvolumes(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PersistentvolumesNameStatusKey(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
) {
  return ['api', '/api/v1/persistentvolumes/{name}/status', params] as const
}

export function useGetApiV1PersistentvolumesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PersistentvolumesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .persistentvolumes(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PersistentvolumesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PersistentvolumesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .persistentvolumes(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PersistentvolumesNameStatusKey() {
  return ['api', '/api/v1/persistentvolumes/{name}/status', 'PUT'] as const
}

export function usePutApiV1PersistentvolumesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PersistentvolumesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .persistentvolumes(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1PersistentvolumesNameStatusKey() {
  return ['api', '/api/v1/persistentvolumes/{name}/status', 'PATCH'] as const
}

export function usePatchApiV1PersistentvolumesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.persistentvolumes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1PersistentvolumesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']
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
              ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .persistentvolumes(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PodsKey() {
  return ['api', '/api/v1/pods'] as const
}

export function useGetApiV1Pods<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.pods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.pods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.pods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PodsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.pods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Pods<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.pods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.pods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.pods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PodsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.pods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PodtemplatesKey() {
  return ['api', '/api/v1/podtemplates'] as const
}

export function useGetApiV1Podtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.podtemplates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PodtemplatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.podtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Podtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.podtemplates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PodtemplatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.podtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ReplicationcontrollersKey() {
  return ['api', '/api/v1/replicationcontrollers'] as const
}

export function useGetApiV1Replicationcontrollers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.replicationcontrollers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReplicationcontrollersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.replicationcontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Replicationcontrollers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.replicationcontrollers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReplicationcontrollersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.replicationcontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ResourcequotasKey() {
  return ['api', '/api/v1/resourcequotas'] as const
}

export function useGetApiV1Resourcequotas<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.resourcequotas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ResourcequotasKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.resourcequotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Resourcequotas<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.resourcequotas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ResourcequotasKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.resourcequotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecretsKey() {
  return ['api', '/api/v1/secrets'] as const
}

export function useGetApiV1Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SecretsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SecretsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ServiceaccountsKey() {
  return ['api', '/api/v1/serviceaccounts'] as const
}

export function useGetApiV1Serviceaccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.serviceaccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServiceaccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Serviceaccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.serviceaccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ServiceaccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ServicesKey() {
  return ['api', '/api/v1/services'] as const
}

export function useGetApiV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchConfigmapsKey() {
  return ['api', '/api/v1/watch/configmaps'] as const
}

export function useGetApiV1WatchConfigmaps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.configmaps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchConfigmapsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchConfigmaps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.configmaps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchConfigmapsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchEndpointsKey() {
  return ['api', '/api/v1/watch/endpoints'] as const
}

export function useGetApiV1WatchEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchEndpointsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchEndpointsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchEventsKey() {
  return ['api', '/api/v1/watch/events'] as const
}

export function useGetApiV1WatchEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchEventsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.watch.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchEventsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.watch.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchLimitrangesKey() {
  return ['api', '/api/v1/watch/limitranges'] as const
}

export function useGetApiV1WatchLimitranges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.limitranges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchLimitrangesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.limitranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchLimitranges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.limitranges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchLimitrangesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.limitranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesKey() {
  return ['api', '/api/v1/watch/namespaces'] as const
}

export function useGetApiV1WatchNamespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.namespaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.namespaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceConfigmapsKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/configmaps', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceConfigmapsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceConfigmapsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceConfigmapsNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/configmaps/{name}', params, params2] as const
}

export function useGetApiV1WatchNamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceConfigmapsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .configmaps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceConfigmapsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .configmaps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceEndpointsKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/endpoints', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceEndpointsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceEndpointsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceEndpointsNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/endpoints/{name}', params, params2] as const
}

export function useGetApiV1WatchNamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceEndpointsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .endpoints(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceEndpointsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .endpoints(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceEventsKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/events', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceEventsNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/events/{name}', params, params2] as const
}

export function useGetApiV1WatchNamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceEventsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceEventsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .events(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceLimitrangesKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/limitranges', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceLimitranges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceLimitrangesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .limitranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceLimitranges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceLimitrangesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .limitranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceLimitrangesNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>[0],
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/limitranges/{name}',
    params,
    params2,
  ] as const
}

export function useGetApiV1WatchNamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceLimitrangesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .limitranges(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceLimitrangesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .limitranges(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespacePersistentvolumeclaimsKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/persistentvolumeclaims', params] as const
}

export function useGetApiV1WatchNamespacesNamespacePersistentvolumeclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePersistentvolumeclaimsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .persistentvolumeclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespacePersistentvolumeclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePersistentvolumeclaimsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .persistentvolumeclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
  >[0],
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/persistentvolumeclaims/{name}',
    params,
    params2,
  ] as const
}

export function useGetApiV1WatchNamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .persistentvolumeclaims(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespacePodsKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/pods', params] as const
}

export function useGetApiV1WatchNamespacesNamespacePods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePodsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.namespaces(params).pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespacePods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePodsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.namespaces(params).pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespacePodsNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/pods/{name}', params, params2] as const
}

export function useGetApiV1WatchNamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePodsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .pods(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePodsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .pods(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespacePodtemplatesKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/podtemplates', params] as const
}

export function useGetApiV1WatchNamespacesNamespacePodtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePodtemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .podtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespacePodtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePodtemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .podtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespacePodtemplatesNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>[0],
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/podtemplates/{name}',
    params,
    params2,
  ] as const
}

export function useGetApiV1WatchNamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePodtemplatesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .podtemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespacePodtemplatesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .podtemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceReplicationcontrollersKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/replicationcontrollers', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceReplicationcontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceReplicationcontrollersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .replicationcontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceReplicationcontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceReplicationcontrollersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .replicationcontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceReplicationcontrollersNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
  >[0],
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/replicationcontrollers/{name}',
    params,
    params2,
  ] as const
}

export function useGetApiV1WatchNamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceReplicationcontrollersNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .replicationcontrollers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceReplicationcontrollersNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .replicationcontrollers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceResourcequotasKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/resourcequotas', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceResourcequotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceResourcequotasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .resourcequotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceResourcequotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceResourcequotasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .resourcequotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceResourcequotasNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>[0],
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/resourcequotas/{name}',
    params,
    params2,
  ] as const
}

export function useGetApiV1WatchNamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceResourcequotasNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .resourcequotas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceResourcequotasNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .resourcequotas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceSecretsKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/secrets', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceSecretsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceSecretsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceSecretsNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/secrets/{name}', params, params2] as const
}

export function useGetApiV1WatchNamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceSecretsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .secrets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceSecretsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .secrets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceServiceaccountsKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/serviceaccounts', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceServiceaccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceServiceaccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceServiceaccountsNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>[0],
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/serviceaccounts/{name}',
    params,
    params2,
  ] as const
}

export function useGetApiV1WatchNamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceServiceaccountsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .serviceaccounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceServiceaccountsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .serviceaccounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceServicesKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/services', params] as const
}

export function useGetApiV1WatchNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNamespaceServicesNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/services/{name}', params, params2] as const
}

export function useGetApiV1WatchNamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceServicesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .services(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNamespaceServicesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .namespaces(params)
          .services(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNamespacesNameKey(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
) {
  return ['api', '/api/v1/watch/namespaces/{name}', params] as const
}

export function useGetApiV1WatchNamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.namespaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNamespacesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.namespaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNodesKey() {
  return ['api', '/api/v1/watch/nodes'] as const
}

export function useGetApiV1WatchNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchNodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchNodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchNodesNameKey(
  params: Parameters<typeof client.api.v1.watch.nodes>[0],
) {
  return ['api', '/api/v1/watch/nodes/{name}', params] as const
}

export function useGetApiV1WatchNodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNodesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchNodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.nodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.nodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchNodesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.nodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchPersistentvolumeclaimsKey() {
  return ['api', '/api/v1/watch/persistentvolumeclaims'] as const
}

export function useGetApiV1WatchPersistentvolumeclaims<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.persistentvolumeclaims.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchPersistentvolumeclaimsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.persistentvolumeclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchPersistentvolumeclaims<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.persistentvolumeclaims.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchPersistentvolumeclaimsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.persistentvolumeclaims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchPersistentvolumesKey() {
  return ['api', '/api/v1/watch/persistentvolumes'] as const
}

export function useGetApiV1WatchPersistentvolumes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.persistentvolumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchPersistentvolumesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.persistentvolumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchPersistentvolumes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.persistentvolumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchPersistentvolumesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.persistentvolumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchPersistentvolumesNameKey(
  params: Parameters<typeof client.api.v1.watch.persistentvolumes>[0],
) {
  return ['api', '/api/v1/watch/persistentvolumes/{name}', params] as const
}

export function useGetApiV1WatchPersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.persistentvolumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchPersistentvolumesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .persistentvolumes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchPersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watch.persistentvolumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchPersistentvolumesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch
          .persistentvolumes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchPodsKey() {
  return ['api', '/api/v1/watch/pods'] as const
}

export function useGetApiV1WatchPods<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.pods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchPodsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchPods<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.pods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchPodsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchPodtemplatesKey() {
  return ['api', '/api/v1/watch/podtemplates'] as const
}

export function useGetApiV1WatchPodtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.podtemplates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchPodtemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.podtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchPodtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.podtemplates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchPodtemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.podtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchReplicationcontrollersKey() {
  return ['api', '/api/v1/watch/replicationcontrollers'] as const
}

export function useGetApiV1WatchReplicationcontrollers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.replicationcontrollers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchReplicationcontrollersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.replicationcontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchReplicationcontrollers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.replicationcontrollers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchReplicationcontrollersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.replicationcontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchResourcequotasKey() {
  return ['api', '/api/v1/watch/resourcequotas'] as const
}

export function useGetApiV1WatchResourcequotas<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.resourcequotas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchResourcequotasKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.resourcequotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchResourcequotas<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.resourcequotas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchResourcequotasKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.resourcequotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchSecretsKey() {
  return ['api', '/api/v1/watch/secrets'] as const
}

export function useGetApiV1WatchSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchSecretsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchSecretsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchServiceaccountsKey() {
  return ['api', '/api/v1/watch/serviceaccounts'] as const
}

export function useGetApiV1WatchServiceaccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.serviceaccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchServiceaccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchServiceaccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.serviceaccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchServiceaccountsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchServicesKey() {
  return ['api', '/api/v1/watch/services'] as const
}

export function useGetApiV1WatchServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.services.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.watch.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.watch.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WatchServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.watch.services.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watch.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
