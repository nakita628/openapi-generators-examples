import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisPolicyV1IndexKey() {
  return ['apis', '/apis/policy/v1/'] as const
}

export function useGetApisPolicyV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.policy.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.policy.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApisPolicyV1IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisPolicyV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.policy.v1.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.policy.v1.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApisPolicyV1IndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsKey(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets',
    params,
    keyArgs,
  ] as const
}

export function useGetApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisPolicyV1NamespacesNamespacePoddisruptionbudgetsKey() {
  return ['apis', '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets', 'POST'] as const
}

export function usePostApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisPolicyV1NamespacesNamespacePoddisruptionbudgetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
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
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsKey() {
  return ['apis', '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets', 'DELETE'] as const
}

export function useDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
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
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    'PUT',
  ] as const
}

export function usePutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusKey(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusKey() {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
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
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisPolicyV1PoddisruptionbudgetsKey() {
  return ['apis', '/apis/policy/v1/poddisruptionbudgets'] as const
}

export function useGetApisPolicyV1Poddisruptionbudgets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.policy.v1.poddisruptionbudgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1PoddisruptionbudgetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1.poddisruptionbudgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisPolicyV1Poddisruptionbudgets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.policy.v1.poddisruptionbudgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1PoddisruptionbudgetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1.poddisruptionbudgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsKey(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
) {
  return [
    'apis',
    '/apis/policy/v1/watch/namespaces/{namespace}/poddisruptionbudgets',
    params,
  ] as const
}

export function useGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1.watch
          .namespaces(params)
          .poddisruptionbudgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1.watch
          .namespaces(params)
          .poddisruptionbudgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameKey(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
  >[0],
) {
  return [
    'apis',
    '/apis/policy/v1/watch/namespaces/{namespace}/poddisruptionbudgets/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1.watch
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.policy.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis.policy.v1.watch
          .namespaces(params)
          .poddisruptionbudgets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisPolicyV1WatchPoddisruptionbudgetsKey() {
  return ['apis', '/apis/policy/v1/watch/poddisruptionbudgets'] as const
}

export function useGetApisPolicyV1WatchPoddisruptionbudgets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1WatchPoddisruptionbudgetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.policy.v1.watch.poddisruptionbudgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisPolicyV1WatchPoddisruptionbudgets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisPolicyV1WatchPoddisruptionbudgetsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis.policy.v1.watch.poddisruptionbudgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
